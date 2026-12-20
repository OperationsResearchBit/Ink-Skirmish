const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const Bots=require('./bots');
const {WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,LOBBY=+process.env.LOBBY||5,PLAN=+process.env.PLAN||40,STEP=+process.env.STEP||2600;
const SPOTS=[['Ridge',170,350],['Bridge',360,500],['Village',550,350]];
const NAMES=['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett'];
// Banner shop: [coins, XP needed]. Index 0 of each list is free. The server is the only judge of ownership.
const CAT={color:[[0,0],[80,0],[80,20],[150,60],[200,100],[250,150]],pattern:[[0,0],[0,0],[60,0],[100,40],[150,100]],emblem:[[0,0],[50,0],[100,40],[100,60],[150,100]],
  skin:[[0,0],[60,0],[60,0],[120,30]]}; // line skins: Ink, Crayon, Pencil, Powder. Prices are a starting guess.
const PAINTERS=['Monet','Frida','Picasso','Dali','Klimt','Manet','Goya','Turner','Vermeer','Hokusai','Matisse','Cezanne','Warhol','Rothko','Seurat','Munch','Degas','Mondrian','Basquiat','Kandinsky'];
const newNick=()=>PAINTERS[crypto.randomInt(PAINTERS.length)]+crypto.randomInt(10,100);
// Achievements: coins are small on purpose (a win pays 50).
const CH=[
 {id:'first',n:'First Splat',d:'Finish your first match',coins:20,goal:1,stat:'games'},
 {id:'win',n:'Top Brush',d:'Win a match',coins:30,goal:1,stat:'wins'},
 {id:'buy',n:'Fresh Paint',d:'Buy a banner item',coins:15,goal:1,stat:'buys'},
 {id:'g10',n:'Studio Regular',d:'Play 10 matches',coins:40,goal:10,stat:'games'},
 {id:'w5',n:'Gallery Wall',d:'Win 5 matches',coins:60,goal:5,stat:'wins'},
 {id:'xp150',n:'Old Master',d:'Reach 150 XP',coins:50,goal:150,stat:'xp'}];
function award(w){
  const got=[];
  for(const c of CH){
    const have=c.stat==='xp'?w.xp:w.stats[c.stat];
    if(!w.ach[c.id]&&have>=c.goal){w.ach[c.id]=1;w.coins+=c.coins;got.push({n:c.n,coins:c.coins})}
  }
  return got;
}
const fix=w=>{w.nick??=newNick();w.stats??={games:0,wins:0,buys:0};w.ach??={};w.owned??={color:[0],pattern:[0,1],emblem:[0]};w.banner??={color:0,pattern:1,emblem:0};w.owned.skin??=[0];w.banner.skin??=0;return w};
const pub=w=>({coins:w.coins,xp:w.xp,owned:w.owned,banner:w.banner,shop:CAT,nick:w.nick,stats:w.stats,ach:w.ach,cheevos:CH});
const DB=process.env.WALLETS||path.join(__dirname,'wallets.json'); // point WALLETS at a persistent disk to keep wallets across deploys
const store=require('./store')({file:DB,url:process.env.SUPABASE_URL,key:process.env.SUPABASE_SERVICE_KEY});
let wallets={};

const server=http.createServer((req,res)=>{
  if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  fs.createReadStream(path.join(__dirname,'docs/online.html')).pipe(res);
});
const wss=new WebSocketServer({server,maxPayload:8192});
let open=null; // quick-play room still in the lobby
const rooms=new Map(); // 5v5 invite rooms still in the lobby
const send=(p,m)=>p.ws&&p.ws.readyState===1&&p.ws.send(JSON.stringify(m));
const all=(r,m)=>r.seats.forEach(s=>s&&send(s,m));
const mates=(r,team,m,not)=>r.seats.forEach(s=>s&&s!==not&&s.team===team&&send(s,m));
const rnd=()=>crypto.randomInt(3);
// Recovery codes: 12 characters from a 32-letter alphabet (60 bits), shown as XXXX-XXXX-XXXX.
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from({length:12},()=>ABC[crypto.randomInt(32)]).join('').replace(/(.{4})(?=.)/g,'$1-');
const tokenFor=code=>Object.keys(wallets).find(t=>wallets[t].code===code);
let misses=0;setInterval(()=>misses=0,60000); // global cap on wrong guesses per minute
function recover(p,m){
  if(p.room||p.misses>=5||misses>=60||typeof m.code!=='string')return send(p,{t:'badcode',why:'busy'});
  const code=m.code.trim().toUpperCase(),t=/^[A-Z2-9]{4}(-[A-Z2-9]{4}){2}$/.test(code)&&tokenFor(code);
  if(!t){p.misses=(p.misses||0)+1;misses++;return send(p,{t:'badcode',why:p.misses>=5?'locked':'unknown'})}
  const old=wallets[p.token];if(p.token!==t&&old&&!old.coins&&!old.xp)delete wallets[p.token]; // drop the empty throwaway wallet
  p.token=t;fix(wallets[t]);save();send(p,{t:'hello',recovered:true,token:t,...wallets[t],shop:CAT,cheevos:CH});
}
function shopOp(p,m){
  const w=wallets[p.token];if(!w||!Object.hasOwn(CAT,m.k)||!Number.isInteger(m.i))return;
  const c=CAT[m.k][m.i];if(!c)return;fix(w);
  const has=w.owned[m.k].includes(m.i);let earned=[];
  if(m.t==='buy'&&!has){
    if(w.xp<c[1]||w.coins<c[0])return send(p,{t:'wallet',...pub(w)});
    w.coins-=c[0];w.owned[m.k].push(m.i);w.stats.buys++;earned=award(w);
  }else if(!has)return;
  w.banner[m.k]=m.i;save();send(p,{t:'wallet',...pub(w),earned});
}
const save=()=>store.save(wallets);
const nearest=([x,y])=>SPOTS.map((o,i)=>[Math.hypot(o[1]-x,o[2]-y),i]).sort((a,b)=>a[0]-b[0])[0][1];

// 5v5 mode: friends share a room code, pick teams, and the host starts.
function roster(r){
  r.seats.forEach(s=>s&&send(s,{t:'room',code:r.code,you:s.name,host:s===r.host,team:s.team,seats:r.seats.map(x=>x&&x.name)}));
}
function seat(p,r,team){
  const free=t=>r.seats.findIndex((s,n)=>!s&&(n<5?0:1)===t);
  let i=free(team);if(i<0)i=free(1-team);
  if(i<0)return false;
  Object.assign(p,{room:r,team:i<5?0:1,name:NAMES[i],orders:{},ready:false});
  r.seats[i]=p;return true;
}
function joinRoom(p,code){
  if(p.room||typeof code!=='string'||!/^[A-Z0-9]{5,8}$/.test(code))return;
  let r=rooms.get(code);
  if(!r)rooms.set(code,r={code,seats:Array(10).fill(null),phase:'lobby',host:p});
  const size=t=>r.seats.filter(s=>s&&s.team===t).length;
  if(!seat(p,r,size(0)<=size(1)?0:1))return send(p,{t:'full'});
  roster(r);
}
function swap(p){
  const r=p.room;
  if(!r||!r.code||r.phase!=='lobby')return;
  if(!r.seats.some((s,n)=>!s&&(n<5?0:1)!==p.team))return;
  r.seats[r.seats.indexOf(p)]=null;seat(p,r,1-p.team);roster(r);
}
function begin(p){
  const r=p.room;
  if(!r||!r.code||r.phase!=='lobby'||r.host!==p)return;
  rooms.delete(r.code);start(r);
  r.timer=setInterval(()=>tick(r),1000);
}
function join(p){
  if(p.room)return;
  if(!open){
    const r=open={seats:Array(10).fill(null),phase:'lobby',secs:LOBBY};
    r.timer=setInterval(()=>tick(r),1000);
  }
  const r=open,size=t=>r.seats.filter(s=>s&&s.team===t).length;
  const team=size(0)<=size(1)?0:1;
  const i=r.seats.findIndex((s,n)=>!s&&(n<5?0:1)===team);
  Object.assign(p,{room:r,team,name:NAMES[i],orders:{},ready:false});
  r.seats[i]=p;
  all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  if(r.seats.every(Boolean))start(r);
}
function tick(r){
  if(--r.secs>0)return all(r,{t:'tick',secs:r.secs});
  r.phase==='lobby'?start(r):resolve(r);
}
function start(r){
  if(open===r)open=null;
  r.phase='plan';r.secs=PLAN;
  r.seats.forEach((s,i)=>{
    if(!s)r.seats[i]={bot:true,team:i<5?0:1,name:NAMES[i],orders:{}};
  });
  const dice=()=>crypto.randomInt(1000)/1000;
  Bots.plan(r.seats,0,dice);Bots.plan(r.seats,1,dice);
  for(const p of r.seats.filter(s=>!s.bot)){
    const held=[0,0,0];
    r.seats.forEach(s=>s.bot&&s.team!==p.team&&s.orders.def&&held[s.orders.def.i]++);
    const spot=crypto.randomInt(10)<7?held.indexOf(Math.min(...held)):rnd();
    send(p,{t:'plan',secs:r.secs,team:p.team,you:p.name,
      hint:`Scout: “Looks thin at the ${SPOTS[spot][0]}. Not certain.”`,
      bots:r.seats.filter(s=>s.bot&&s.team===p.team).map(s=>{const [k,o]=Object.entries(s.orders)[0];return{name:s.name,k,i:o.i}})});
  }
}
// The server alone turns drawn points into orders. Enemy orders are never sent to a client.
function order(p,m){
  const r=p.room;
  if(!r||r.phase!=='plan'||p.ready||!['atk','def'].includes(m.k)||!Array.isArray(m.pts))return;
  const pts=m.pts.slice(0,200).filter(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite))
    .map(([x,y])=>[Math.round(Math.min(690,Math.max(30,x))),Math.round(Math.min(745,Math.max(245,y)))]);
  if(pts.length<2)return;
  p.orders[m.k]={i:nearest(m.k==='atk'?pts.at(-1):pts[pts.length>>1]),pts};
  mates(r,p.team,{t:'stroke',name:p.name,k:m.k,skin:wallets[p.token]?.banner?.skin|0,pts},p);
}
function ready(p){
  const r=p.room;
  if(!r||r.phase!=='plan')return;
  p.ready=true;
  if(r.seats.every(s=>s.bot||s.ready))resolve(r);
}
function resolve(r){
  if(r.phase!=='plan')return;
  r.phase='radio';clearInterval(r.timer);
  const n=(t,k,i)=>r.seats.filter(s=>s.team===t&&s.orders[k]?.i===i).length;
  const took=[0,1].map(t=>SPOTS.map((_,i)=>n(t,'atk',i)>n(1-t,'def',i)));
  const score=took.map(a=>a.filter(Boolean).length);
  // Orders are locked now, so revealing them cannot be used to cheat.
  [0,1].forEach(t=>mates(r,t,{t:'battle',step:STEP,took,orders:r.seats.flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,i:o.i,pts:s.team===t?o.pts:undefined})))}));
  all(r,{t:'radio',line:'HQ: “Orders received. All squads moving.”'});
  SPOTS.forEach((o,i)=>setTimeout(()=>[0,1].forEach(t=>mates(r,t,{t:'radio',
    line:`${o[0]}: ${took[t][i]?'“We took their position.”':'“No breakthrough.”'} ${took[1-t][i]?'“They overran our line!”':'“Our line is quiet.”'}`})),STEP*(i+1)));
  setTimeout(()=>finish(r,score),STEP*4);
}
function finish(r,score){
  for(const p of r.seats.filter(s=>!s.bot)){
    const a=score[p.team],b=score[1-p.team];
    const [word,c,x]=a>b?['Victory',50,40]:a===b?['Stalemate',25,20]:['Defeat',10,10];
    const sent=Object.keys(p.orders).length>0,w=wallets[p.token];
    fix(w);let earned=[];
    let bonus=0;const today=new Date().toISOString().slice(0,10);
    if(sent){w.coins+=c;w.xp+=x;w.stats.games++;if(a>b){w.stats.wins++;if(w.daily!==today){w.daily=today;bonus=25;w.coins+=bonus}}earned=award(w)}
    send(p,{t:'end',title:`${word}: ${a} taken, ${b} lost`,c:sent?c:0,x:sent?x:0,bonus,...pub(w),earned});
    p.room=null;
  }
  save();
}
wss.on('connection',ws=>{
  const p={ws};let budget=40;
  const refill=setInterval(()=>budget=40,1000);
  ws.on('error',()=>{});
  ws.on('message',raw=>{
    if(--budget<0)return;
    let m;try{m=JSON.parse(raw)}catch{return}
    if(!m)return;
    if(m.t==='hello'&&!p.token){
      const known=typeof m.token==='string'&&Object.hasOwn(wallets,m.token);
      p.token=known?m.token:crypto.randomUUID();
      wallets[p.token]??={coins:0,xp:0};fix(wallets[p.token]);
      if(!(Date.now()-wallets[p.token].seen<DAY/2)){wallets[p.token].seen=Date.now();save()} // last visit, written at most twice a day
      if(!wallets[p.token].code){wallets[p.token].code=newCode();save()}
      send(p,{t:'hello',token:p.token,lost:typeof m.token==='string'&&!known,...wallets[p.token],shop:CAT,cheevos:CH});
    }else if(!p.token)return;
    else if(m.t==='recover')recover(p,m);
    else if(m.t==='buy'||m.t==='equip')shopOp(p,m);
    else if(m.t==='join')m.code===undefined?join(p):joinRoom(p,m.code);
    else if(m.t==='swap')swap(p);
    else if(m.t==='begin')begin(p);
    else if(m.t==='order')order(p,m);
    else if(m.t==='ready')ready(p);
  });
  ws.on('close',()=>{
    clearInterval(refill);p.ws=null;
    const r=p.room;if(!r)return;
    if(r.phase==='lobby'){
      r.seats[r.seats.indexOf(p)]=null;p.room=null;
      if(r.code){
        const next=r.seats.find(Boolean);
        if(!next)return rooms.delete(r.code);
        if(r.host===p)r.host=next;
        return roster(r);
      }
      if(!r.seats.some(Boolean)){clearInterval(r.timer);if(open===r)open=null}
    }else if(r.phase==='plan')ready(p); // don't make others wait
  });
});
const DAY=864e5,STALE_DAYS=+process.env.STALE_DAYS||30;
// Remove wallets nobody has used: no coins, no XP, no finished match, not seen for STALE_DAYS days.
function sweep(){
  const cut=Date.now()-STALE_DAYS*DAY;let n=0;
  for(const t of Object.keys(wallets)){
    const w=wallets[t];
    if(!w.coins&&!w.xp&&!(w.stats&&w.stats.games)&&w.seen<cut){delete wallets[t];n++}
  }
  if(n){save();console.log(`Removed ${n} unused wallets`)}
}
store.load().then(w=>{
  wallets=w;
  for(const t in wallets)wallets[t].seen??=Date.now(); // wallets from before this feature start their clock now
  sweep();setInterval(sweep,6*3600e3).unref();
  server.listen(PORT,()=>console.log(`Ink Skirmish on http://localhost:${PORT} (${Object.keys(w).length} wallets, storage: ${store.remote?'Supabase':'file'})`));
}).catch(e=>{console.error('Could not load wallets:',e.message);process.exit(1)});
for(const sig of ['SIGTERM','SIGINT'])process.on(sig,()=>store.flush().finally(()=>process.exit(0))); // save pending changes when Render stops the server
