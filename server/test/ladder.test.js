/* Ladder rules, then two live matches: human v human is rated and survives a restart, human v bots is not. */
const a=require('assert'),{spawn}=require('child_process'),WS=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
const port=4600+Math.floor(Math.random()*300),file=path.join(os.tmpdir(),'ink-ladder-'+port+'.json');
const start=()=>new Promise(res=>{const s=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT:port,WALLETS:file,LOBBY:1,PLAN:30,STEP:20},stdio:'pipe'});
  s.stdout.on('data',d=>/on http/.test(d)&&res(s))});
const client=token=>new Promise(res=>{const w=new WS('ws://localhost:'+port),got=[];
  const send=m=>w.send(JSON.stringify(m)),wait=async(t,ms=8000)=>{for(let i=0;i<ms/50;i++){const m=got.find(x=>x.t===t);if(m)return m;await new Promise(r=>setTimeout(r,50))}throw Error('no '+t)};
  w.on('message',d=>got.push(JSON.parse(d)));w.on('open',()=>{send({t:'hello',token});res({w,got,send,wait})})});
const line=[[100,300],[300,400],[560,340]];
const play=async(p,ordered=true)=>{await p.wait('plan');if(ordered)for(const k of ['atk','def'])p.send({t:'order',k,pts:line});p.send({t:'ready'})};
(async()=>{
  let srv=await start();
  try{
    const [h,g]=[await client(),await client()],[ht,gt]=[(await h.wait('hello')).token,(await g.wait('hello')).token];
    h.send({t:'join',mode:'pvp'});g.send({t:'join',mode:'pvp'});await Promise.all([play(h),play(g,false)]);
    const [x,y]=[await h.wait('end'),await g.wait('end')];
    a.match((await h.wait('plan')).hint,/^Ranked/);a.equal(x.rank.games,1);a.equal(y.rank.games,1);
    a.ok(y.rank.r<1000,'no order sent is a loss');a.equal(x.rank.r,x.title.startsWith('Victory')?1016:x.title.startsWith('Stalemate')?1000:984); // bots can decide either way
    console.log('  human v human:',x.line,'|',y.line);
    const [c,d]=[await client(),await client()];await c.wait('hello');await d.wait('hello');c.send({t:'join'});d.send({t:'join'});await Promise.all([play(c),play(d)]);
    const cz=await c.wait('end');a.equal(cz.rank.games,0);a.match(cz.line,/unchanged: Play Now/);a.match((await c.wait('plan')).hint,/^Unranked/);
    const s=await client();await s.wait('hello');s.send({t:'join',mode:'pvp'});await play(s);const z=await s.wait('end');
    a.equal(z.rank.r,1000);a.equal(z.rank.games,0);a.match(z.line,/unchanged/);
    console.log('  human v bots:',z.line);
    await new Promise(r=>setTimeout(r,1500));srv.kill();await new Promise(r=>setTimeout(r,300));srv=await start();
    for(const [t,end] of [[ht,x],[gt,y]]){const again=await client(t);a.equal((await again.wait('hello')).rank.r,end.rank.r)}
    console.log('ladder ok');
  }finally{srv.kill();fs.rmSync(file,{force:true})}
})().then(()=>process.exit(0),e=>{console.error(e);process.exit(1)});
