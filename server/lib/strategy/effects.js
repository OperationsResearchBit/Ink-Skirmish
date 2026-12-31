/* System: Strategy. The only places strategy touches combat: one small capped effect. */
const {active}=require('./synergies');
/* Small effect that stops growing at level 3. It only applies to a linked attack. */
function boost(seats,wallets,rand=Math.random){
  for(const p of seats){
    const dots=!p.bot&&wallets[p.token]?.dots,a=p.orders.atk,d=p.orders.def,id=dots&&active(dots);
    if(!id||a?.link===undefined)continue;
    const lv=Math.min(3,dots.synergies[id].n)*(a.aff==='road'?require('./affinity').TUNE.roadBoost:1);
    if(id==='rally'&&a.hurt&&rand()<.02*lv)a.vet=a.rallied=true;
    if(id==='anvil'&&d&&rand()<.02*lv)d.extra=true;
  }
}
module.exports={boost};
