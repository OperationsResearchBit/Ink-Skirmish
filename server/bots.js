// Bots: each one fills the gap its team left, with a little painter's temperament.
// Weights were tuned by simulation against rushing, turtling and random teams. Bots never peek at enemy orders.
const STYLE=[0,.8,-.8,.4,-.4,0,.8,-.8,.4,-.4]; // by seat: bold brush (+) or careful hand (-)
// Two moods per match, so bots are not predictable. Each lists the value of an attack on a spot that already
// has 0, 1, 2, 3+ of our attackers, and of a defense on a spot that already has 0, 1, 2+ of our defenders.
const MOODS=[{ATK:[.7,-.3,-1.3,-2.7],DEF:[-.9,.7,-1.7]},   // sweep: spread out and take ground (tuned)
             {ATK:[.3,1.6,.2,-2],DEF:[.8,0,-1.5]}];        // guard: cover each spot, then pair up
/* Personalities the player can learn: each match the other side plays one of these. They change what a bot
   prefers, never what it can see. `attack` shifts the odds of attacking; `pile` rewards joining a spot. */
const STYLES={
  generalist:{attack:0,pile:0,tell:'They spread their squads about.'},
  aggressor:{attack:.8,pile:.7,tell:'They like to go all out on attack.'},
  sentinel:{attack:-.45,pile:0,tell:'They dig in and guard.'}
};
const pick=rand=>Object.keys(STYLES)[rand()*3|0];
function plan(seats,team,rand,style='generalist'){
  const {attack,pile}=STYLES[style],{ATK,DEF}=MOODS[rand()<.75?0:1],n={atk:[0,0,0],def:[0,0,0]};
  seats.forEach(s=>{if(s&&s.team===team)for(const k in s.orders)n[k][s.orders[k].i]++});
  seats.forEach((s,seat)=>{
    if(!s||!s.bot||s.team!==team)return;
    let best={v:-99};
    for(const k of['atk','def'])for(let i=0;i<3;i++){
      const v=rand()+(k==='atk'?STYLE[seat]:-STYLE[seat])*.1+(k==='atk'?ATK[Math.min(n.atk[i],3)]+attack+(n.atk[i]===1||n.atk[i]===2?pile:0):DEF[Math.min(n.def[i],2)]-attack);
      if(v>best.v)best={v,k,i};
    }
    s.orders={[best.k]:{i:best.i}};n[best.k][best.i]++;
  });
}
module.exports={plan,pick,STYLES};
