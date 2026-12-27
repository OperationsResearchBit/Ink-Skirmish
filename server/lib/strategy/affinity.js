/* System: Strategy. One chosen terrain affinity per player, open to new and veteran dots alike.
   Values are first tuning guesses. Familiarity is recorded for identity only and never adds strength. */
const TUNE={forestStrong:.05,hillHaste:.02,roadReach:40,roadBoost:1.5},IDS=['forest','hill','road'],HQ=[360,690];
// Same points as the painted roads in docs/game/woodland-board.js.
const ROADS=[[170,350],[360,500],[550,350]].map(([x,y])=>[HQ,[(360+x)/2+(x<360?-25:25),(690+y)/2],[x,y]]);
const dist=([x,y],a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+u*dx-x,a[1]+u*dy-y)};
function onRoad(pts){
  const path=[HQ,...pts],s=[];
  path.slice(1).forEach((b,i)=>{const a=path[i];for(let n=0;n<20;n++)s.push([a[0]+(b[0]-a[0])*n/20,a[1]+(b[1]-a[1])*n/20])});
  return s.filter(q=>ROADS.some(r=>dist(q,r[0],r[1])<=32||dist(q,r[1],r[2])<=32)).length>=.4*s.length;
}
const chosen=(wallets,p)=>!p.bot&&wallets[p.token]?.dots?.affinity;
// Before linking: note the ground under each order and widen a road dot's link reach.
function prepare(seats,wallets,terrain=[]){
  for(const p of seats)for(const [k,o] of Object.entries(p.orders)){
    o.ground=terrain.find(t=>t.i===o.i)?.k??(k==='atk'&&o.pts&&onRoad(o.pts)?'road':undefined);
    const id=chosen(wallets,p);
    if(k!=='atk'||!id||!o.pts)continue;
    if(id==='road'?onRoad(o.pts):o.ground===id){o.aff=id;if(id==='road')o.reach=TUNE.roadReach}
  }
}
// After linking and existing boosts.
function apply(seats,rand=Math.random){
  for(const {orders:{atk:a}} of seats){
    if(!a?.aff)continue;
    if(a.aff==='road'&&a.link===undefined)delete a.aff;
    else if(a.aff==='forest'&&rand()<TUNE.forestStrong)a.strong=true;
    else if(a.aff==='hill')a.haste=Math.max(a.haste||0,TUNE.hillHaste);
  }
}
function pick(w,id){if(!w?.dots||!IDS.includes(id))return false;w.dots.affinity=id;return true}
module.exports={TUNE,prepare,apply,pick,onRoad,chosen};
