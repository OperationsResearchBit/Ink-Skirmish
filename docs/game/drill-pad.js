/* System: UI. Drill pad: the board area (30..690, 245..745) with one ringed target and your practice stroke. */
function drillDraw(c,spot,t){
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#fbf8f1';c.fillRect(0,0,660,500);c.translate(-30,-245);
  c.textAlign='center';c.lineCap=c.lineJoin='round';c.font="22px 'Permanent Marker',cursive";
  SPOTS.forEach((o,i)=>{c.strokeStyle=i===spot?'#2b2b2b':'#b5ad9d';c.lineWidth=i===spot?6:3;
    c.beginPath();c.arc(o.x,o.y,i===spot?48:34,0,7);c.stroke();c.fillStyle=c.strokeStyle;c.fillText(o.n,o.x,o.y+76)});
  if(!t)return;
  c.strokeStyle=c.fillStyle=t.k==='atk'?'#d92d20':'#2f5bea';c.lineWidth=9;
  c.beginPath();t.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
  const tip=t.at(-1);c.beginPath();c.arc(tip[0],tip[1],t.k==='atk'?11:5,0,7);c.fill();
}
function drillInput(cv,kind,paint,done){
  let t=null;
  const at=e=>{const r=cv.getBoundingClientRect();return[30+(e.clientX-r.left-cv.clientLeft)*660/cv.clientWidth,245+(e.clientY-r.top-cv.clientTop)*500/cv.clientHeight]};
  cv.onpointerdown=e=>{if(t)return;t=[at(e)];t.k=kind();t.id=e.pointerId;t.t0=performance.now();t.ts=e.timeStamp;t.w=[11];cv.setPointerCapture(e.pointerId);paint(t)};
  cv.onpointermove=e=>{if(!t||e.pointerId!==t.id)return;const all=e.getCoalescedEvents?.();for(const v of all?.length?all:[e])addPoint(t,at(v),v);paint(t)};
  cv.onpointerup=e=>{if(!t||e.pointerId!==t.id)return;addPoint(t,at(e),e);const s=t;t=null;paint(s);done(s)};
  cv.onpointercancel=()=>{t=null;paint(null)};
}
