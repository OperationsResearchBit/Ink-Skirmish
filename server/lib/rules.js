/* Pure game rules, no network: which spot an order lands on, who takes what, and what a result pays. */
const {SPOTS}=require('./config'),isClean=require('./clean');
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
const cross=(a,b,c,d)=>{
  const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
  return o(a,b,c)!==o(a,b,d)&&o(c,d,a)!==o(c,d,b);
};
// The enemy draws from the other edge, so their line is flipped about its spot. No drawn paths: same spot and side.
function crosses(a,d){
  if(a.i!==d.i)return false;
  if(!a.pts||!d.pts)return a.side===d.side;
  const path=[HQ,...a.pts],line=d.pts.map(([x,y])=>[x,2*SPOTS[d.i][2]-y]);
  return path.slice(1).some((q,n)=>line.slice(1).some((s,m)=>cross(path[n],q,line[m],s)));
}
const length=o=>o.pts?[HQ,...o.pts].reduce((n,q,i,all)=>i?n+Math.hypot(q[0]-all[i-1][0],q[1]-all[i-1][1]):0,0):Math.hypot(SPOTS[o.i][1]-HQ[0],SPOTS[o.i][2]-HQ[1]);
// Orders without a drawn path (bots) get a random side.
function capture(seats,rand=Math.random,hill=-1){
  const all=seats.flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,o})));
  for(const {k,o} of all){o.side=o.pts?sideOf(k,o.i,o.pts):o.side??rand()*3|0;if(k==='atk'&&o.style==='loop'&&o.pts)o.side=2-o.side;delete o.stop;delete o.did;delete o.out;delete o.zapped;delete o.at;o.clean=isClean(k,o.pts,SPOTS[o.i][1],SPOTS[o.i][2])}
  // Commander abilities ride on the defense line, which still blocks. Rally makes your attackers there fight at double strength.
  for(const c of all.filter(x=>x.o.cmd==='rally'))for(const e of all)if(e.o.i===c.o.i&&e.team===c.team&&e.k==='atk')e.o.vet=e.o.rallied=true;
  // Earned veteran status (vet) is shown, never counted. Strength comes only from in-match effects.
  const left=new Map(all.filter(x=>x.k==='def').map(d=>[d,d.o.boost||d.o.extra||d.o.clean||d.o.i===hill?2:1]));
  const splash=all.filter(x=>x.o.cmd==='splash'),glow=all.filter(x=>x.o.cmd==='guard');
  // Attackers resolve in the order they arrive (shortest path first). A linked pair arrives together.
  const pace=o=>length(o)*(1-(o.haste||0));
  const eta=x=>x.o.link===undefined?pace(x.o):Math.min(...all.filter(y=>y.k==='atk'&&y.o.link===x.o.link).map(y=>pace(y.o)));
  for(const a of all.filter(x=>x.k==='atk').sort((p,q)=>eta(p)-eta(q)||(p.o.link??-1)-(q.o.link??-1))){
    // Keep guard: crossing the glowing line wounds the dot, which loses its veteran edge. Each line catches one.
    const z=glow.findIndex(d=>d.team!==a.team&&crosses(a.o,d.o));
    if(z>=0){const [d]=glow.splice(z,1);d.o.did=true;a.o.zapped=true;a.o.vet=a.o.rallied=false}
    const ds=[...left.keys()].filter(d=>d.team!==a.team&&d.o.i===a.o.i&&d.o.side===a.o.side&&left.get(d)>0);
    let need=(a.o.rallied?2:1)+(a.o.boost?1:0)+(a.o.strong?1:0)+(a.o.clean?1:0);
    const blocked=()=>ds.reduce((n,d)=>n+left.get(d),0)>=need;
    if(!blocked())continue;
    // Ink Splash answers the first blocked dot on its team, then it is spent.
    const s=splash.findIndex(x=>x.team===a.team);
    if(s>=0){const [c]=splash.splice(s,1);c.o.at=a.o.i;const d=ds.find(x=>left.get(x)>0);left.set(d,0);d.o.out=true;if(!blocked())continue}
    for(const d of ds){const n=Math.min(need,left.get(d));if(!n)break;left.set(d,left.get(d)-n);need-=n;d.o.did=true}
    a.o.stop=.76; // how far along its path the attacker is halted
  }
  const took=[0,1].map(t=>SPOTS.map((_,i)=>all.some(x=>x.team===t&&x.k==='atk'&&x.o.i===i&&x.o.stop===undefined)));
  return {took,score:took.map(a=>a.filter(Boolean).length)};
}
// [title word, coins, XP] for a team that scored a against b.
const outcome=(a,b)=>a>b?['Victory',50,40]:a===b?['Stalemate',25,20]:['Defeat',10,10];
module.exports={sideOf,nearest,spotOf,capture,outcome};
