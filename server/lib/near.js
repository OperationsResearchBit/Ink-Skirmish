/* System: Strategy. After orders lock, one of a player's dots may report an attack on its spot. Words only:
   no effect, and nothing about the enemy beyond the fact that the spot is attacked. */
const {VETERAN,LEVEL,level}=require('./strategy/data');
module.exports=function near(seat,seats,wallets){
  for(const k of ['def','atk']){
    const o=seat.orders[k];
    if(!o||!seats.some(e=>e.team!==seat.team&&e.orders.atk?.i===o.i))continue;
    const vet=(wallets[seat.token]?.dots?.[k]?.xp||0)>=VETERAN;
    const rally=level(wallets[seat.token]?.xp)>=LEVEL.rally;
    return{near:k,say:vet&&rally?'Something is near. I could Rally.':'Something is near'};
  }
  return null;
};
