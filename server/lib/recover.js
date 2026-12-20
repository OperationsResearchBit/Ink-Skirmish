/* Recovery codes: 12 characters from a 32-letter alphabet (60 bits), shown as XXXX-XXXX-XXXX. */
const crypto=require('crypto'),G=require('./state'),{send}=require('./net'),{fix,pub}=require('./wallet'),{CAT,CH}=require('./shop');
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from({length:12},()=>ABC[crypto.randomInt(32)]).join('').replace(/(.{4})(?=.)/g,'$1-');
const tokenFor=code=>Object.keys(G.wallets).find(t=>G.wallets[t].code===code);
let misses=0;setInterval(()=>misses=0,60000); // global cap on wrong guesses per minute
function recover(p,m){
  if(p.room||p.misses>=5||misses>=60||typeof m.code!=='string')return send(p,{t:'badcode',why:'busy'});
  const code=m.code.trim().toUpperCase(),t=/^[A-Z2-9]{4}(-[A-Z2-9]{4}){2}$/.test(code)&&tokenFor(code);
  if(!t){p.misses=(p.misses||0)+1;misses++;return send(p,{t:'badcode',why:p.misses>=5?'locked':'unknown'})}
  const W=G.wallets,was=p.token,old=W[was];if(was!==t&&old&&!old.coins&&!old.xp)delete W[was]; // drop the empty throwaway wallet
  p.token=t;fix(W[t]);G.save([t,was]);send(p,{t:'hello',recovered:true,token:t,...W[t],shop:CAT,cheevos:CH});
}
module.exports={newCode,recover};
