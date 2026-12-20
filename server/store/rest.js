/* One request to the Supabase wallets table; GET returns the rows, anything else throws on failure. */
module.exports=(base,hdr)=>async function call(method,qs,body,extra){
  const r=await fetch(base+qs,{method,headers:{...hdr,...extra},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw new Error(`${method} wallets ${r.status}: ${(await r.text()).slice(0,200)}`);
  return method==='GET'?r.json():null;
};
