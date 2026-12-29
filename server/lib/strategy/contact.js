/* System: Strategy. When an attack path touches a defender. NOT wired into combat yet.
   Aggressive dots engage from farther out; cautious dots must get closer. */
const {HQ}=require('../config');
const reach=d=>{const a=d?d.origin.aggression+d.drift.aggression:50;return Math.max(40,Math.min(80,60+(a-50)*.6))};
// Distance walked along the path until the defender at `at` is within r; null if never.
function contact(pts,at,r){
  let a=HQ,walked=0;
  for(const b of pts){
    const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),fx=a[0]-at[0],fy=a[1]-at[1];
    const c=fx*fx+fy*fy-r*r;
    if(c<=0)return walked;
    if(len){const h=(fx*dx+fy*dy)/len,q=h*h-c,s=-h-Math.sqrt(q);if(q>=0&&s>=0&&s<=len)return walked+s}
    walked+=len;a=b;
  }
  return null;
}
module.exports={reach,contact};
