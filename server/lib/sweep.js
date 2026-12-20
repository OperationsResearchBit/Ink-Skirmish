/* Remove wallets nobody has used: no coins, no XP, no finished match, not seen for STALE_DAYS days. */
const G=require('./state'),{DAY,STALE_DAYS}=require('./config');
module.exports=function sweep(){
  const cut=Date.now()-STALE_DAYS*DAY,W=G.wallets;const gone=[];
  for(const t of Object.keys(W)){
    const w=W[t];
    if(!w.coins&&!w.xp&&!(w.stats&&w.stats.games)&&w.seen<cut){delete W[t];gone.push(t)}
  }
  if(gone.length){G.save(gone);console.log(`Removed ${gone.length} unused wallets`)}
};
