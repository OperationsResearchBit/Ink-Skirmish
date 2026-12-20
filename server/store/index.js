/* Wallet storage. With SUPABASE_URL and SUPABASE_SERVICE_KEY set, wallets live in Supabase (store/remote.js);
   otherwise in a local JSON file (store/file.js). The server keeps all wallets in memory and calls save()
   after changes; they are written about one second later, in batches. */
module.exports=function makeStore({file,url,key}){
  const remote=!!(url&&key);
  const be=remote?require('./remote')(url,key):require('./file')(file);
  let cur={},timer=null,busy=null,again=false;
  async function flush(){
    clearTimeout(timer);timer=null;
    if(busy){again=true;return busy}
    busy=be.write(cur).catch(e=>{console.error('wallet save failed, will retry:',e.message);schedule(5000)}).finally(()=>{busy=null;if(again){again=false;schedule()}});
    return busy;
  }
  function schedule(ms=1000){if(!timer)timer=setTimeout(flush,ms)}
  return {remote,load:be.load,flush,save(wallets){cur=wallets;schedule()}};
};
