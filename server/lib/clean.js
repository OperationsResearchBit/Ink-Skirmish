/* System: Strategy. Clean stroke: a smooth line, well placed. Mirrors docs/game/clean.js. */
function isClean(k,pts,x,y){
  if(!pts||pts.length<2)return false;
  const p=k==='atk'?pts.at(-1):pts[pts.length>>1];
  if(Math.hypot(p[0]-x,p[1]-y)>(k==='atk'?30:60))return false;
  const line=[pts[0]];let len=0;
  for(const b of pts.slice(1)){let a=line.at(-1),d;
    while((d=Math.hypot(b[0]-a[0],b[1]-a[1]))>=20){a=[a[0]+(b[0]-a[0])*20/d,a[1]+(b[1]-a[1])*20/d];line.push(a);len+=20}}
  let rough=0;
  for(let i=2;i<line.length;i++){const [a,b,c]=[line[i-2],line[i-1],line[i]];
    let t=Math.abs(Math.atan2(c[1]-b[1],c[0]-b[0])-Math.atan2(b[1]-a[1],b[0]-a[0]));
    rough+=Math.max(0,Math.min(t,2*Math.PI-t)-.2)}
  return len>=60&&rough<=1.2;
}
module.exports=isClean;
