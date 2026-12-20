const clampPt=([x,y])=>[Math.round(Math.min(690,Math.max(30,x))),Math.round(Math.min(745,Math.max(245,y)))];
const sentPts=t=>t.filter((_,i)=>i%Math.ceil(t.length/200)===0||i===t.length-1).slice(-200);
// Same rule as the server: an arrow counts at its tip, a defense line at its middle point (middle by point count). far = not near any spot.
function spotFor(t){
  const pts=sentPts(t).map(clampPt);if(pts.length<2)return null;
  const pt=t.k==='atk'?pts.at(-1):pts[pts.length>>1];
  const ds=SPOTS.map(o=>Math.hypot(o.x-pt[0],o.y-pt[1])),i=ds.indexOf(Math.min(...ds));
  return{i,far:ds[i]>95,pt};
}
const strokeSpot=k=>{const t=strokes.find(x=>x.k===k);return t&&spotFor(t)};
