/* Wallet backend 2: a Supabase table (see supabase.sql). Only changed wallets are written, in batches; the store says which ones to look at. */
module.exports=function remoteBackend(url,key){
  const base=url.replace(/\/+$/,'')+'/rest/v1/wallets';
  const hdr={apikey:key,'content-type':'application/json'};
  if(/^eyJ/.test(key||''))hdr.authorization='Bearer '+key; // legacy JWT keys; the newer sb_secret_ keys go in apikey only
  const saved=new Map(),call=require('./rest')(base,hdr); // saved: token -> JSON last written
  async function load(){
    const out={};
    for(let from=0;;from+=1000){
      const rows=await call('GET',`?select=token,data&order=token&limit=1000&offset=${from}`);
      for(const r of rows){out[r.token]=r.data;saved.set(r.token,JSON.stringify(r.data))}
      if(rows.length<1000)break;
    }
    return out;
  }
  async function write(cur,dirty){ // dirty: tokens changed since the last write, or null to compare every wallet
    const up=[],gone=[],now=new Date().toISOString();
    for(const t of dirty||new Set([...Object.keys(cur),...saved.keys()])){
      if(!Object.hasOwn(cur,t)){if(saved.has(t))gone.push(t);continue}
      const s=JSON.stringify(cur[t]);if(saved.get(t)!==s)up.push({token:t,code:cur[t].code||null,data:cur[t],updated_at:now,_s:s});
    }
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
