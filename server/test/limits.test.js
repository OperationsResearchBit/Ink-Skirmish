/* Limits: header handling, rolling hour (fake clock), then real sockets at the real numbers. */
const a=require('assert'),{spawn}=require('child_process'),WS=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
const {addressOf,create,HOUR}=require('../lib/limits');
const req=h=>({headers:h,socket:{remoteAddress:'10.0.0.1'}});
a.equal(addressOf(req({'cf-connecting-ip':'203.0.113.5','x-forwarded-for':'6.6.6.6'}),true),'203.0.113.5');
a.equal(addressOf(req({'cf-connecting-ip':'2001:db8::1'}),true),'2001:db8::1');
for(const h of [{},{'x-forwarded-for':'6.6.6.6'},{'cf-connecting-ip':'junk'},{'cf-connecting-ip':''},{'cf-connecting-ip':'1.1.1.1, 2.2.2.2'}])a.equal(addressOf(req(h),true),null);
a.equal(addressOf(req({'cf-connecting-ip':'203.0.113.5'}),false),'10.0.0.1'); // headers ignored off Render
let t=0;const L=create(()=>t);
for(let i=0;i<40;i++)a.ok(L.newWallet('a'));a.ok(!L.newWallet('a'));
t=HOUR-1;a.ok(!L.newWallet('a'));t=HOUR;a.ok(L.newWallet('a'));
t=3*HOUR;for(let i=0;i<600;i++)a.ok(L.newWallet('n'+(i%20)));a.ok(!L.newWallet('fresh'));a.ok(!L.newWallet(null));
const s=L.enter('x');s.release();s.release();for(let i=0;i<40;i++)a.ok(L.enter('x').release);a.equal(L.enter('x').code,4001); // double release frees one only

const port=5300+Math.floor(Math.random()*500),file=path.join(os.tmpdir(),'ink-limits-'+port+'.json');
const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,RENDER:'true',PORT:port,WALLETS:file,SUPABASE_URL:'',SUPABASE_SERVICE_KEY:''},stdio:['ignore','pipe','inherit']});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const open=ip=>new Promise((res,rej)=>{const w=new WS('ws://localhost:'+port,{headers:ip?{'cf-connecting-ip':ip}:{}}),c={w,code:0,got:[]};
  w.on('message',d=>c.got.push(JSON.parse(d)));w.on('close',n=>c.code=n);w.on('error',rej);
  w.on('open',()=>setTimeout(()=>res(c),30))});
const many=async(n,ip)=>{const out=[];for(let i=0;i<n;i+=50)out.push(...await Promise.all(Array.from({length:Math.min(50,n-i)},(_,j)=>open(ip(i+j)))));return out};
const ask=async(c,m,f)=>{c.w.send(JSON.stringify(m));for(let i=0;i<100;i++){const x=c.got.find(f);if(x)return x;await sleep(20)}throw Error('no reply to '+m.t)};
const reply=m=>m.t==='hello'||m.t==='refused';
(async()=>{
  await new Promise(r=>srv.stdout.on('data',d=>/on http/.test(d)&&r()));
  // per address
  let c=await many(40,()=>'198.51.100.1');a.ok(c.every(x=>!x.code));
  a.equal((await open('198.51.100.1')).code,4001);
  c[0].w.close();await sleep(100);a.equal((await open('198.51.100.1')).code,0);a.equal((await open('198.51.100.1')).code,4001);
  c[1].w.terminate();await sleep(200);a.equal((await open('198.51.100.1')).code,0); // abnormal close frees its slot
  // 40 new wallets from one address, the 41st refused; a known wallet and recovery still work
  const first=await ask(c[2],{t:'hello'},reply);a.equal(first.t,'hello');
  for(let i=3;i<40;i++)a.equal((await ask(c[i],{t:'hello'},reply)).t,'hello');
  const extra=async()=>{c[0]=await open('198.51.100.1');return c[0]};
  c[3].w.close();await sleep(100);let x=await extra();a.equal((await ask(x,{t:'hello'},reply)).t,'hello'); // 39th
  c[4].w.close();await sleep(100);x=await extra();a.equal((await ask(x,{t:'hello'},reply)).t,'hello'); // 40th
  c[5].w.close();await sleep(100);x=await extra();a.equal((await ask(x,{t:'hello',token:'gone'},reply)).t,'refused'); // 41st
  a.equal((await ask(x,{t:'recover',code:first.code},m=>m.recovered)).token,first.token);
  c[6].w.close();await sleep(100);x=await extra();a.equal((await ask(x,{t:'hello',token:first.token},reply)).token,first.token);
  // total
  // the server now holds exactly 1000 when the next new socket is refused
  const before=await open('198.51.100.9');a.equal(before.code,0);
  let n=0,more=[];for(;;){const k=await open(`10.${n>>8}.${n&255}.1`);n++;if(k.code){a.equal(k.code,4002);break}more.push(k);a.ok(n<1100)}
  const held=41+more.length; // 40 slots at the first address, plus `before`, plus `more`
  a.equal(held,1000);
  more[0].w.close();await sleep(100);a.equal((await open('192.0.2.1')).code,0);a.equal((await open('192.0.2.2')).code,4002);
  // 600 new wallets in total through real sockets: 40 exist from the first address, so 560 more are accepted
  let made=40;more[1].w.close();more[2].w.close();await sleep(100);
  for(let i=0;;i++){const k=await open(`172.16.${i>>8}.${i&255}`);const r=await ask(k,{t:'hello'},reply);k.w.close();await sleep(5);if(r.t==='refused')break;made++;a.ok(made<=600)}
  a.equal(made,600);
  console.log('limits ok');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{srv.kill();fs.rmSync(file,{force:true});setTimeout(()=>process.exit(),200)});
