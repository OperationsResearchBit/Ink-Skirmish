/* Ladder edge cases: eligibility, 5v5, duplicate wallets, one-time results, disconnects and recovery. */
const a=require('assert'),{spawn}=require('child_process'),WS=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
const port=4900+Math.floor(Math.random()*90),file=path.join(os.tmpdir(),'ink-rules-'+port+'.json'),own=file+'.unit';
process.env.WALLETS=own;delete process.env.SUPABASE_URL;
const G=require('../lib/state'),L=require('../lib/ladder'),finish=require('../lib/finish');
const human=(token,team,sent=true)=>({token,team,orders:sent?{atk:{i:0}}:{}});
const room=(seats,code)=>{const r={seats,code,pvp:true};r.rated=L.eligible(r);return r};
function units(){
  G.wallets={x:{coins:0,xp:0},y:{coins:0,xp:0}};
  a.equal(L.eligible(room([human('x',0),human('y',1)])),true);
  a.equal(L.eligible(room([human('x',0),human('y',0),{bot:true,team:1}])),false,'humans on one side only');
  a.equal(L.eligible(room([human('x',0),human('x',1)])),false,'same wallet on both sides');
  a.equal(L.eligible(room([human('x',0),human('y',1)],'ROOM42')),false,'5v5 room');
  a.equal(L.eligible({seats:[human('x',0),human('y',1)]}),false,'Play Now is never rated');
  const r=room([human('x',0),human('y',1)]);finish(r,[2,1]);finish(r,[2,1]);
  a.deepEqual([G.wallets.x.ladder.r,G.wallets.y.ladder.r,G.wallets.x.ladder.games],[1016,984,1],'result counted once');
  const five=room([human('x',0),human('y',1)],'ROOM42');finish(five,[0,3]);a.equal(G.wallets.x.ladder.r,1016);
  G.wallets.y.ladder.r=100;finish(room([human('x',0),human('y',1,false)]),[0,3]);a.equal(G.wallets.y.ladder.r,100,'floor');
}
const client=token=>new Promise(res=>{const w=new WS('ws://localhost:'+port),got=[];
  const send=m=>w.send(JSON.stringify(m)),wait=async t=>{for(let i=0;i<160;i++){const m=got.find(x=>x.t===t);if(m)return m;await new Promise(r=>setTimeout(r,50))}throw Error('no '+t)};
  w.on('message',d=>got.push(JSON.parse(d)));w.on('open',()=>{send({t:'hello',token});res({w,got,send,wait})})});
(async()=>{
  units();
  const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT:port,WALLETS:file,LOBBY:2,PLAN:30,STEP:20},stdio:'pipe'});
  await new Promise(res=>srv.stdout.on('data',d=>/on http/.test(d)&&res()));
  try{
    const p=await client(),token=(await p.wait('hello')).token,twin=await client(token);await twin.wait('hello');
    p.send({t:'join',mode:'pvp'});twin.send({t:'join',mode:'pvp'});await p.wait('plan');
    a.equal(twin.got.some(m=>m.t==='plan'||m.t==='lobby'),false,'one seat per wallet');
    p.send({t:'ready'});await p.wait('end');
    const [h,q]=[await client(),await client()],hello=await q.wait('hello');await h.wait('hello');
    h.send({t:'join',mode:'pvp'});q.send({t:'join',mode:'pvp'});await h.wait('plan');await q.wait('plan');
    q.w.close();await new Promise(r=>setTimeout(r,200));
    for(const k of ['atk','def'])h.send({t:'order',k,pts:[[100,300],[560,340]]});h.send({t:'ready'});
    await h.wait('end');
    const back=await client(hello.token);const rank=(await back.wait('hello')).rank;
    a.deepEqual([rank.r,rank.games],[984,1],'leaving before ordering is a loss');
    const other=await client();await other.wait('hello');other.send({t:'recover',code:hello.code});
    for(let i=0;i<100&&!other.got.some(m=>m.recovered);i++)await new Promise(r=>setTimeout(r,50));
    a.equal(other.got.find(m=>m.recovered).rank.r,984,'recovery keeps the rating');
    console.log('ladder rules ok');
  }finally{srv.kill();fs.rmSync(file,{force:true})}
})().then(()=>0,e=>{console.error(e);process.exitCode=1}).finally(()=>setTimeout(()=>{fs.rmSync(own,{force:true});process.exit()},1500));
