/* System: input. Add a width-aware point to an active stroke. */
function addPoint(t,p,e){
  const a=t.at(-1),d=Math.hypot(p[0]-a[0],p[1]-a[1]);
  if(d<2)return 0;
  const speed=d/Math.max(4,e.timeStamp-t.ts),press=e.pointerType==='pen'&&e.pressure?.6+e.pressure*.8:1;
  t.w.push(t.w.at(-1)*.75+Math.max(5,Math.min(13,13-speed*5))*press*.25);t.push(p);t.ts=e.timeStamp;
  return d;
}
