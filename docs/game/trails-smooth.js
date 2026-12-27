/* System: Presentation. trails drawing, part 3 of 12. */
/* Arrows are brushed: smoothed, thin at the tail, full at the head. Yours follow your stroke; theirs sweep in from the far HQ. */
function smooth(t){
  let p=t.reduce((a,q,i)=>{if(!i||i===t.length-1||Math.hypot(q[0]-a.at(-1)[0],q[1]-a.at(-1)[1])>18)a.push(q);return a},[]);
  for(let n=0;n<3&&p.length>2;n++)p=[p[0],...p.slice(1).flatMap((b,i)=>{const a=p[i];return [[.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]]]}),p.at(-1)];
  return p;
}
/* The side an order works on: 0 left, 1 centre, 2 right. Same rule as server/lib/rules.js. */
const SIDES=['left','centre','right'];
function sideOf(k,i,pts){
  const {x,y}=SPOTS[i],band=dx=>dx< -35?0:dx>35?2:1;
  if(k==='def')return band(pts[pts.length>>1][0]-x);
  let a=[360,690];
  for(const b of pts){
    for(let n=1;n<=60;n++){const px=a[0]+(b[0]-a[0])*n/60,py=a[1]+(b[1]-a[1])*n/60;if(Math.hypot(px-x,py-y)<=90)return band(px-x)}
    a=b;
  }
  return band(a[0]-x);
}
function march(i,from=1){const s=SPOTS[i],c=from===1?[(360+s.x)/2+40,(275+s.y)/2]:[s.x+(from-1)*170,s.y-40];
  return Array.from({length:21},(_,n)=>{const u=n/20,v=1-u;return [v*v*360+2*u*v*c[0]+u*u*s.x,v*v*275+2*u*v*c[1]+u*u*s.y]})}
function pathOf(o){const s=SPOTS[o.i];return o.team===side?smooth([[360,690],...(o.pts||[]),...(o.pts&&o.k==='atk'?[]:[[s.x,s.y]])]):march(o.i,o.side)}
