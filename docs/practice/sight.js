/* System: Gameplay (practice only). Sight and hearing: cabins and rocks block sight; forest and mountain shorten it.
   Ranges are first guesses. */
const SIGHT=170,HEAR=260,FOREST=[190,450,65],HILL=[360,370,65],BLOCKS=[[455,520,24],[270,380,24],[530,300,24]];
const hyp=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),inside=(p,z)=>hyp(p,z)<z[2],rough=p=>inside(p,FOREST)||inside(p,HILL);
function blocked(a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  return BLOCKS.some(([x,y,r])=>{const u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+u*dx-x,a[1]+u*dy-y)<r});
}
const sees=(a,b)=>hyp(a,b)<=SIGHT*(rough(a)||rough(b)?.6:1)&&!blocked(a,b);
// outline of what the dot can see right now
const view=a=>Array.from({length:72},(_,i)=>{
  const t=i/72*7,max=SIGHT*(rough(a)?.6:1);let p=a;
  for(let r=8;r<=max;r+=8){const q=[a[0]+Math.cos(t)*r,a[1]+Math.sin(t)*r];if(blocked(a,q))break;p=q}
  return p;
});
