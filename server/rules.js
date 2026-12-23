/* Pure game rules, no network: which spot an order lands on, who takes what, and what a result pays. */
const {SPOTS}=require('./config');
const nearest=([x,y])=>SPOTS.map((o,i)=>[Math.hypot(o[1]-x,o[2]-y),i]).sort((a,b)=>a[0]-b[0])[0][1];
// An attack counts at its tip, a defense at its middle point (by count).
const spotOf=(k,pts)=>nearest(k==='atk'?pts.at(-1):pts[pts.length>>1]);
// Counter orders: a drawn defense line stops one enemy arrow that crosses it on the way to ANOTHER spot.
// Enemy squads march from the far HQ on a gentle curve. Only the line within 160px of its middle counts.
const march=i=>{const [,x,y]=SPOTS[i],c=[(360+x)/2+40,(275+y)/2];
  return Array.from({length:21},(_,n)=>{const u=n/20,v=1-u;return [v*v*360+2*u*v*c[0]+u*u*x,v*v*275+2*u*v*c[1]+u*u*y]})};
const turn=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
const cross=(a,b,c,d)=>turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0;
function counter(seats){
  seats.forEach(s=>s.orders.atk&&delete s.orders.atk.stop);
  for(const s of seats){
    const d=s.orders.def;if(!d?.pts)continue;
    const mid=d.pts[d.pts.length>>1],near=p=>Math.hypot(p[0]-mid[0],p[1]-mid[1])<=160;
    for(const e of seats){
      const a=e.orders.atk;if(e.team===s.team||!a||a.stop!==undefined||a.i===d.i)continue;
      const n=march(a.i).findIndex((q,j,m)=>j&&d.pts.some((p,k)=>k&&near(p)&&near(d.pts[k-1])&&cross(m[j-1],q,d.pts[k-1],p)));
      if(n>0){a.stop=n/20;break}
    }
  }
}
// A team takes a spot when its attackers there outnumber the other team's defenders there.
function capture(seats){
  counter(seats);
  const n=(t,k,i)=>seats.filter(s=>s.team===t&&s.orders[k]?.i===i&&s.orders[k].stop===undefined).length;
  const took=[0,1].map(t=>SPOTS.map((_,i)=>n(t,'atk',i)>n(1-t,'def',i)));
  return {took,score:took.map(a=>a.filter(Boolean).length)};
}
// [title word, coins, XP] for a team that scored a against b.
const outcome=(a,b)=>a>b?['Victory',50,40]:a===b?['Stalemate',25,20]:['Defeat',10,10];
module.exports={nearest,spotOf,capture,outcome};
