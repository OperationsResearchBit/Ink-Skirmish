/* Pure game rules, no network: which spot an order lands on, who takes what, and what a result pays. */
const {SPOTS}=require('./config');
const nearest=([x,y])=>SPOTS.map((o,i)=>[Math.hypot(o[1]-x,o[2]-y),i]).sort((a,b)=>a[0]-b[0])[0][1];
// An attack counts at its tip, a defense at its middle point (by count).
const spotOf=(k,pts)=>nearest(k==='atk'?pts.at(-1):pts[pts.length>>1]);
// A team takes a spot when its attackers there outnumber the other team's defenders there.
function capture(seats){
  const n=(t,k,i)=>seats.filter(s=>s.team===t&&s.orders[k]?.i===i).length;
  const took=[0,1].map(t=>SPOTS.map((_,i)=>n(t,'atk',i)>n(1-t,'def',i)));
  return {took,score:took.map(a=>a.filter(Boolean).length)};
}
// [title word, coins, XP] for a team that scored a against b.
const outcome=(a,b)=>a>b?['Victory',50,40]:a===b?['Stalemate',25,20]:['Defeat',10,10];
module.exports={nearest,spotOf,capture,outcome};
