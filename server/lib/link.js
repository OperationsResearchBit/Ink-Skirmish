/* Squad linking: start your arrow on a friendly arrow (a teammate's, or a bot's straight trail from HQ), away from HQ, and, if both attack one spot, you march as a pair.
   A linked pair shares veteran status. One link per squad. */
const {SPOTS}=require('./config');
const HQ=[360,690],REACH=30,CLEAR=90;
const near=([x,y],pts,reach=REACH)=>pts.slice(1).some((b,n)=>{
  const a=pts[n],dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(a[0]+u*dx-x,a[1]+u*dy-y)<=reach;
});
function pairs(seats){
  const all=seats.filter(s=>s.orders.atk).map(s=>({team:s.team,o:s.orders.atk,path:s.orders.atk.pts||[HQ,SPOTS[s.orders.atk.i].slice(1)]}));
  all.forEach(x=>{delete x.o.link;delete x.o.knot});
  let n=0;
  for(const a of all){
    if(a.o.link!==undefined||!a.o.pts||Math.hypot(a.o.pts[0][0]-HQ[0],a.o.pts[0][1]-HQ[1])<=CLEAR)continue;
    const b=all.find(x=>x!==a&&x.team===a.team&&x.o.i===a.o.i&&x.o.link===undefined&&near(a.o.pts[0],x.path,a.o.reach));
    if(b){a.o.link=b.o.link=n++;a.o.knot=a.o.pts[0]}
  }
}
function share(seats){
  const atk=seats.map(s=>s.orders.atk).filter(o=>o&&o.link!==undefined);
  for(const o of atk)if(atk.some(x=>x.link===o.link&&x.vet))o.vet=true;
}
module.exports={pairs,share};
