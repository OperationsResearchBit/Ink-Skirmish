/* System: sandbox. Prototype engagement rule; the game does not load this.
   BODY is physical reach. A defender whose trained trait fits the moment reaches EXTRA farther. */
const BODY=30,EXTRA=20,NEAR=90;
function radius(d,defs){
  if(!d.trait)return BODY; // new or untrained dot
  const ally=defs.some(o=>o!==d&&Math.hypot(o.x-d.x,o.y-d.y)<=NEAR);
  const fits={aggression:true,support:ally,independence:!ally,leadership:false}[d.trait];
  return BODY+(fits?EXTRA:0);
}
// Distance walked along the path until it is within r of the dot; null for a miss.
function touch(path,d,r){
  let walked=0;
  for(let i=1;i<path.length;i++){
    const [ax,ay]=path[i-1],[bx,by]=path[i],dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy),fx=ax-d.x,fy=ay-d.y,c=fx*fx+fy*fy-r*r;
    if(c<=0)return walked;
    if(len){const h=(fx*dx+fy*dy)/len,q=h*h-c,s=-h-Math.sqrt(q);if(q>=0&&s>=0&&s<=len)return walked+s}
    walked+=len;
  }
  return null;
}
// The first defender the path reaches, or null.
const first=(path,defs)=>defs.map(d=>({d,at:touch(path,d,radius(d,defs))})).filter(h=>h.at!==null).sort((a,b)=>a.at-b.at)[0]||null;
if(typeof module!=='undefined')module.exports={BODY,EXTRA,radius,touch,first};
