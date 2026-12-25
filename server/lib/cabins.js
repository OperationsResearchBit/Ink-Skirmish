/* Woodland cabins. Same spots as docs/game/woodland-board.js. First dot to arrive collects, once per match. */
const CABINS=[{id:'cabin-0',x:133,y:501,xp:31},{id:'cabin-1',x:661,y:442,xp:9},{id:'cabin-3',x:423,y:304,xp:23}],REACH=55,HQ=[360,690];
// Distance walked along a drawn path before coming within reach of (x,y), or Infinity.
function arrive(pts,{x,y}){
  let a=HQ,walked=0;
  for(const b of pts){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    for(let n=0;n<=40;n++)if(Math.hypot(a[0]+(b[0]-a[0])*n/40-x,a[1]+(b[1]-a[1])*n/40-y)<=REACH)return walked+len*n/40;
    a=b;walked+=len;
  }
  return Infinity;
}
// How often an attacking bot heads for a cabin, by its team's personality.
const GREED={aggressor:.5,generalist:.3,sentinel:.12};
// Player paths are server-checked. A bot that fancies a cabin walks straight to it; its XP goes to nobody.
function collect(seats,styles=[],rand=Math.random){
  const paths=new Map(seats.map(p=>{
    if(!p.bot)return[p,p.orders.atk?.pts];
    const go=p.orders.atk&&rand()<(GREED[styles[p.team]]||0),c=go&&CABINS[rand()*CABINS.length|0];
    return[p,c?[[c.x,c.y]]:null];
  }));
  return CABINS.flatMap(c=>{
    let best=null,d=Infinity;
    for(const p of seats){const pts=paths.get(p);if(pts){const n=arrive(pts,c);if(n<d){d=n;best=p}}}
    return best&&!best.bot?[{id:c.id,xp:c.xp,p:best}]:[];
  });
}
module.exports={collect,CABINS};
