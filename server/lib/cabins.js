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
// Only server-checked paths count. Bots have no paths, so they collect nothing.
function collect(seats){
  return CABINS.flatMap(c=>{
    let best=null,d=Infinity;
    for(const p of seats){const pts=!p.bot&&p.orders.atk?.pts;if(pts){const n=arrive(pts,c);if(n<d){d=n;best=p}}}
    return best?[{id:c.id,xp:c.xp,p:best}]:[];
  });
}
module.exports={collect,CABINS};
