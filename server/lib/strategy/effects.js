/* System: Strategy. The only places strategy touches combat: two small capped effects. */
const {VETERAN}=require('./data');
const {active}=require('./synergies');
/* Small effect that stops growing at level 3. It only applies to a linked attack. */
function boost(seats,wallets,rand=Math.random){
  for(const p of seats){
    const dots=!p.bot&&wallets[p.token]?.dots,a=p.orders.atk,d=p.orders.def,id=dots&&active(dots);
    if(!id||a?.link===undefined)continue;
    const lv=Math.min(3,dots.synergies[id].n)*(a.aff==='road'?require('./affinity').TUNE.roadBoost:1);
    if(id==='breakthrough')a.haste=.01*lv; // arrives sooner, so also meets guards sooner
    if(id==='rally'&&a.hurt&&rand()<.02*lv)a.vet=a.rallied=true;
    if(id==='anvil'&&d&&rand()<.02*lv)d.extra=true;
  }
}
/* Personality + XP: the attacker's most-grown trait gives a tiny speed edge when it acts in character.
   Needs 3 drift and 300 XP; level 3 (900 XP) is the ceiling. Never guards, never stacks with a synergy. */
const HABIT={aggression:a=>a.style==='charge',independence:a=>a.link===undefined,support:a=>a.link!==undefined,leadership:a=>a.link!==undefined&&!a.knot};
function temper(seats,wallets){
  for(const p of seats){
    const d=!p.bot&&wallets[p.token]?.dots?.atk,a=p.orders.atk;
    if(!d||!a||d.xp<VETERAN)continue;
    const [trait,v]=Object.entries(d.drift).sort((x,y)=>y[1]-x[1])[0];
    if(v>=3&&HABIT[trait](a))a.haste=Math.max(a.haste||0,.01*Math.min(3,Math.floor(d.xp/VETERAN)));
  }
}
module.exports={boost,temper};
