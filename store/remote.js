/* Wallet backend 2: a Supabase table (see supabase.sql). Only changed wallets are written, in batches. */
module.exports=function remoteBackend(url,key){
  const base=url.replace(/\/+$/,'')+'/rest/v1/wallets';
  const hdr={apikey:key,'content-type':'application/json'};
  if(/^eyJ/.test(key||''))hdr.authorization='Bearer '+key; // legacy JWT keys; the newer sb_secret_ keys go in apikey only
  const saved=new Map(); // token -> JSON last written
  async function call(method,qs,body,extra){
    const r=await fetch(base+qs,{method,headers:{...hdr,...extra},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(15000)});
    if(!r.ok)throw new Error(`${method} wallets ${r.status}: ${(await r.text()).slice(0,200)}`);
    return method==='GET'?r.json():null;
  }
  async function load(){
    const out={};
    for(let from=0;;from+=1000){
      const rows=await call('GET',`?select=token,data&order=token&limit=1000&offset=${from}`);
      for(const r of rows){out[r.token]=r.data;saved.set(r.token,JSON.stringify(r.data))}
      if(rows.length<1000)break;
    }
    return out;
  }
  async function write(cur){
    const up=[],now=new Date().toISOString();
    for(const t of Object.keys(cur)){const s=JSON.stringify(cur[t]);if(saved.get(t)!==s)up.push({token:t,code:cur[t].code||null,data:cur[t],updated_at:now,_s:s})}
    const gone=[...saved.keys()].filter(t=>!Object.hasOwn(cur,t));
    for(let i=0;i<up.length;i+=200){
      const part=up.slice(i,i+200);
      await call('POST','?on_conflict=token',part.map(({_s,...row})=>row),{prefer:'resolution=merge-duplicates,return=minimal'});
      for(const r of part)saved.set(r.token,r._s);
    }
    for(let i=0;i<gone.length;i+=100){
      await call('DELETE',`?token=in.(${gone.slice(i,i+100).join(',')})`,null,{prefer:'return=minimal'});
      gone.slice(i,i+100).forEach(t=>saved.delete(t));
    }
  }
  return {load,write};
};
