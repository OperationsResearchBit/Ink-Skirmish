/* Buy or equip a banner item. The server checks ownership, price and XP. */
const G=require('./state'),{send}=require('./net'),{fix,pub,award}=require('./wallet'),{CAT}=require('./shop');
module.exports=function shopOp(p,m){
  const w=G.wallets[p.token];if(!w||!Object.hasOwn(CAT,m.k)||!Number.isInteger(m.i))return;
  const c=CAT[m.k][m.i];if(!c)return;fix(w);
  const has=w.owned[m.k].includes(m.i);let earned=[];
  if(m.t==='buy'&&!has){
    if(w.xp<c[1]||w.coins<c[0])return send(p,{t:'wallet',...pub(w)});
    w.coins-=c[0];w.owned[m.k].push(m.i);w.stats.buys++;earned=award(w);
  }else if(!has)return;
  if(m.k!=='cast')w.banner[m.k]=m.i;G.save([p.token]);send(p,{t:'wallet',...pub(w),earned});
};
