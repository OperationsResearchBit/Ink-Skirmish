/* First message on a connection: find or create the wallet and send it back. */
const crypto=require('crypto'),G=require('./state'),{DAY}=require('./config'),{send}=require('./net'),{fix}=require('./wallet'),{newCode}=require('./recover'),{CAT,CH}=require('./shop'),limits=require('./limits'),{view}=require('./ladder');
module.exports=function hello(p,m){
  const W=G.wallets,known=typeof m.token==='string'&&Object.hasOwn(W,m.token);
  if(!known&&!limits.shared.newWallet(p.addr))return send(p,{t:'refused'});
  p.token=known?m.token:crypto.randomUUID();
  W[p.token]??={coins:0,xp:0};fix(W[p.token]);
  if(!(Date.now()-W[p.token].seen<DAY/2)){W[p.token].seen=Date.now();G.save([p.token])} // last visit, written at most twice a day
  if(!W[p.token].code){W[p.token].code=newCode();G.save([p.token])}
  send(p,{t:'hello',token:p.token,lost:typeof m.token==='string'&&!known,...W[p.token],rank:view(W[p.token]),shop:CAT,cheevos:CH});
};
