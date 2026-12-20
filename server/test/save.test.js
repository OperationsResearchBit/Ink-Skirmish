/* Wallet saves: only changed wallets are looked at and sent; a failed write is retried. */
const a=require('assert'),calls=[];let fail=false;
global.fetch=async(u,o)=>{calls.push(o.method+':'+(o.body||''));if(fail)return{ok:false,status:500,text:async()=>'x'};
  return{ok:true,json:async()=>o.method==='GET'?[{token:'a',data:{c:1}},{token:'b',data:{c:2}}]:null}};
const be=require('../store/remote')('http://x','sb_k'),posts=()=>calls.filter(c=>c.startsWith('POST'));
(async()=>{
  const cur=await be.load();a.deepEqual(Object.keys(cur),['a','b']);calls.length=0;
  await be.write(cur,['a']);a.equal(posts().length,0);                 // unchanged: nothing sent
  cur.a.c=9;cur.b.c=9;await be.write(cur,['a']);
  a.equal(posts().length,1);a.ok(calls[0].includes('"a"')&&!calls[0].includes('"b"')); // only the dirty one
  await be.write(cur,null);a.equal(posts().length,2);                    // null: full compare finds b
  delete cur.a;calls.length=0;await be.write(cur,['a']);a.ok(calls[0].startsWith('DELETE:'));
  const st=require('../store')({url:'http://x',key:'sb_k'});await st.load();calls.length=0;fail=true;
  const w={a:{c:5}};st.save(w,['a']);await st.flush();fail=false;calls.length=0;
  await new Promise(r=>setTimeout(r,5200));a.equal(posts().length,1);        // retried with the same token
  process.exit(console.log('save ok')||0);
})().catch(e=>{console.error(e);process.exit(1)});
