/* Wallet lifecycle over WebSocket: recovering another wallet in a second tab must not break a running
   match on the first one, and cleanup must never remove the wallet of a player in a match. */
const a=require('assert'),{spawn}=require('child_process'),WS=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
const port=4700+Math.floor(Math.random()*500),file=path.join(os.tmpdir(),'ink-wallet-'+port+'.json');
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT:port,WALLETS:file,LOBBY:1,PLAN:30,STEP:20,SUPABASE_URL:'',SUPABASE_SERVICE_KEY:''},stdio:'pipe'});
let err='';srv.stderr.on('data',d=>err+=d);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const client=token=>new Promise(res=>{const w=new WS('ws://localhost:'+port),got=[];
  w.on('message',d=>got.push(JSON.parse(d)));w.on('open',()=>{w.send(JSON.stringify({t:'hello',token}));res({got,send:m=>w.send(JSON.stringify(m)),
  wait:async(f,ms=8000)=>{for(let i=0;i<ms/50;i++){const m=got.find(f);if(m)return m;await sleep(50)}throw Error('timed out; server said: '+err.slice(0,600))}})})});
const is=t=>m=>m.t===t,line=[[100,300],[300,400],[560,340]];
const stored=()=>JSON.parse(fs.readFileSync(file));
(async()=>{
  await new Promise(r=>srv.stdout.on('data',d=>/on http/.test(d)&&r()));
  const tabA=await client(),a0=await tabA.wait(is('hello'));
  const tabB=await client(a0.token);a.equal((await tabB.wait(is('hello'))).token,a0.token); // same wallet in both tabs
  const other=await client(),b0=await other.wait(is('hello'));
  tabA.send({t:'join'});await tabA.wait(is('plan'));
  tabB.send({t:'recover',code:b0.code});
  a.equal((await tabB.wait(m=>m.recovered)).token,b0.token);
  await sleep(1300); // let the save batch reach disk
  a.ok(stored()[a0.token],'wallet A removed while its match is running');
  tabA.send({t:'order',k:'atk',pts:line});tabA.send({t:'order',k:'def',pts:line});tabA.send({t:'ready'});
  const end=await tabA.wait(is('end'));
  const paid=end.earned.reduce((n,e)=>n+e.coins,0);
  a.ok(end.c>0&&end.x>0);
  a.equal(end.coins,end.c+end.bonus+paid);a.ok(end.xp>=end.x); // cabin finds can add XP on top
  a.equal(end.stats.games,1);
  await sleep(1300);
  const w=stored()[a0.token];
  a.deepEqual([w.coins,w.xp,w.stats.games,w.code],[end.coins,end.xp,1,a0.code]);
  const back=await client(a0.token),h=await back.wait(is('hello')); // server still up, wallet intact
  a.deepEqual([h.lost,h.coins,h.xp],[false,end.coins,end.xp]);

  // Cleanup: an empty wallet that looks long unused is kept once its player is in a match.
  process.env.WALLETS=file+'.unit';
  const G=require('../lib/state'),{start}=require('../lib/match'),sweep=require('../lib/sweep');
  G.wallets={playing:{coins:0,xp:0,seen:1},idle:{coins:0,xp:0,seen:1}};
  const room={seats:Array(10).fill(null),phase:'lobby'};
  room.seats[0]={token:'playing',team:0,name:'Alpha',orders:{},room};
  start(room);sweep();
  a.deepEqual(Object.keys(G.wallets),['playing']);
  await G.store.flush();
  console.log('wallet ok');
})().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>{srv.kill();for(const f of [file,file+'.unit'])fs.rmSync(f,{force:true});setTimeout(()=>process.exit(),100)});
