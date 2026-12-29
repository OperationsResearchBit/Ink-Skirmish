/* Over WebSocket: quick play (plan, ready, result, buy), then a 5v5 room (join, swap, begin). */
const a=require('assert'),{spawn}=require('child_process'),WS=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
const port=4100+Math.floor(Math.random()*500),file=path.join(os.tmpdir(),'ink-test-'+port+'.json');
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT:port,WALLETS:file,LOBBY:40,PLAN:30,STEP:20},stdio:'pipe'});
const client=()=>new Promise(res=>{const w=new WS('ws://localhost:'+port),got=[];
  w.on('message',d=>got.push(JSON.parse(d)));w.on('open',()=>{w.send(JSON.stringify({t:'hello'}));res({w,got,send:m=>w.send(JSON.stringify(m)),
  wait:async(t,ms=15000)=>{for(let i=0;i<ms/50;i++){const m=got.find(x=>x.t===t);if(m)return m;await new Promise(r=>setTimeout(r,50))}throw Error('no '+t)}})})});
const line=[[100,300],[300,400],[560,340]];
(async()=>{
  await new Promise(r=>srv.stdout.on('data',d=>/on http/.test(d)&&r()));
  const p=await client();a.equal((await p.wait('hello')).coins,0);
  p.send({t:'join'});const plan=await p.wait('plan',12000);a.ok(plan.you);
  a.equal(plan.muster.reduce((n,t)=>n+t.players.filter(x=>x.bot).length,0),9,'one Quick Play player gets nine bot-filled seats');
  a.equal(plan.bots.length,4,'all four same-team bot seats are reported');
  p.send({t:'order',k:'atk',pts:line});p.send({t:'order',k:'def',pts:line});p.send({t:'ready'});
  const end=await p.wait('end');a.ok(end.title&&end.coins>0);
  p.send({t:'buy',k:'color',i:1});a.equal((await p.wait('wallet')).coins>=0,true);
  const [h,g]=[await client(),await client()];await h.wait('hello');await g.wait('hello');
  h.send({t:'join',code:'ROOM42'});const r1=await h.wait('room');a.equal(r1.host,true);
  g.send({t:'join',code:'ROOM42'});const r2=await g.wait('room');a.notEqual(r2.team,r1.team);
  g.send({t:'swap'});await new Promise(r=>setTimeout(r,200));a.equal(g.got.filter(m=>m.t==='room').at(-1).team,r1.team);
  h.send({t:'begin'});a.ok(await h.wait('plan'));
  console.log('match ok');
})().then(()=>0,e=>{console.error(e);process.exitCode=1}).finally(()=>{srv.kill();fs.rmSync(file,{force:true});setTimeout(()=>process.exit(),100)});
