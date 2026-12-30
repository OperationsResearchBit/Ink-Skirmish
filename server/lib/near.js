/* System: Strategy. After orders lock, one of a player's dots may report an attack on its spot. Words only:
   no effect, and nothing about the enemy beyond the fact that the spot is attacked. */
const {VETERAN,LEVEL,level}=require('./strategy/data');
module.exports=function near(seat,seats,wallets,terrain){
  // Same silence rule as war.js: Sneak is never heard; forest cover hides unless your team has forest affinity.
  const woods=seats.some(s=>s.team===seat.team&&!s.bot&&wallets[s.token]?.dots?.affinity==='forest');
  const heard=a=>a.style!=='sneak'&&(woods||!terrain?.some(t=>t.k==='forest'&&t.i===a.i));
  for(const k of ['def','atk']){
    const o=seat.orders[k];
    if(!o||!seats.some(e=>e.team!==seat.team&&e.orders.atk?.i===o.i&&heard(e.orders.atk)))continue;
    const vet=(wallets[seat.token]?.dots?.[k]?.xp||0)>=VETERAN;
    const rally=level(wallets[seat.token]?.xp)>=LEVEL.rally;
    return{near:k,say:vet&&rally?'Something is near. I could Rally.':'Something is near'};
  }
  return null;
};
