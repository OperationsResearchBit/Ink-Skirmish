/* Pure game rules, no network: which spot an order lands on, who takes what, and what a result pays. */
const {SPOTS}=require('./config');
const nearest=([x,y])=>SPOTS.map((o,i)=>[Math.hypot(o[1]-x,o[2]-y),i]).sort((a,b)=>a[0]-b[0])[0][1];
// An attack counts at its tip, a defense at its middle point (by count).
const spotOf=(k,pts)=>nearest(k==='atk'?pts.at(-1):pts[pts.length>>1]);
// Paths decide the fight. An attack comes at a spot from the left (0), centre (1) or right (2): where the drawn
// path first gets close. A defense guards the side its middle is on. Each defender stops ONE attacker on its
// own side; a team takes the spot when any of its attackers gets through.
const HQ=[360,690],band=dx=>dx< -35?0:dx>35?2:1;
function sideOf(k,i,pts){
  const [,x,y]=SPOTS[i];
  if(k==='def')return band(pts[pts.length>>1][0]-x);
  let a=HQ;
  for(const b of pts){
    for(let n=1;n<=60;n++){const px=a[0]+(b[0]-a[0])*n/60,py=a[1]+(b[1]-a[1])*n/60;if(Math.hypot(px-x,py-y)<=90)return band(px-x)}
    a=b;
  }
  return band(a[0]-x);
}
// Orders without a drawn path (bots) get a random side.
function capture(seats,rand=Math.random,hill=-1){
  const all=seats.flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,o})));
  for(const {k,o} of all){o.side=o.pts?sideOf(k,o.i,o.pts):o.side??rand()*3|0;if(k==='atk'&&o.style==='loop'&&o.pts)o.side=2-o.side;delete o.stop;delete o.did;delete o.out}
  // Commander abilities take the guard's place: splash washes out one enemy guard, rally makes your attackers there veterans.
  for(const c of all.filter(x=>x.o.cmd))for(const e of all){
    if(e.o.i!==c.o.i||e.o.cmd)continue;
    if(c.o.cmd==='rally'&&e.team===c.team&&e.k==='atk')e.o.vet=true;
    if(c.o.cmd==='splash'&&e.team!==c.team&&e.k==='def'&&!e.o.out){e.o.out=true;break}
  }
  // A veteran guard can stop two attackers; it takes two guard stops to halt a veteran attacker.
  const left=new Map(all.filter(x=>x.k==='def'&&!x.o.cmd&&!x.o.out).map(d=>[d,d.o.vet||d.o.boost||d.o.i===hill?2:1]));
  for(const a of all.filter(x=>x.k==='atk')){
    const ds=[...left.keys()].filter(d=>d.team!==a.team&&d.o.i===a.o.i&&d.o.side===a.o.side&&left.get(d)>0);
    let need=(a.o.vet?2:1)+(a.o.boost?1:0);
    if(ds.reduce((n,d)=>n+left.get(d),0)<need)continue;
    for(const d of ds){const n=Math.min(need,left.get(d));if(!n)break;left.set(d,left.get(d)-n);need-=n;d.o.did=true}
    a.o.stop=.76; // how far along its path the attacker is halted
  }
  const took=[0,1].map(t=>SPOTS.map((_,i)=>all.some(x=>x.team===t&&x.k==='atk'&&x.o.i===i&&x.o.stop===undefined)));
  return {took,score:took.map(a=>a.filter(Boolean).length)};
}
// [title word, coins, XP] for a team that scored a against b.
const outcome=(a,b)=>a>b?['Victory',50,40]:a===b?['Stalemate',25,20]:['Defeat',10,10];
module.exports={sideOf,nearest,spotOf,capture,outcome};
