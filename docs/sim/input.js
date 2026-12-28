/* System: UI (sim only). Pointer drawing with the game's own nib sampling (game/nib.js). */
let draft=null,pid=null;
const at=e=>{const r=cv.getBoundingClientRect();const fit=(v,a,b)=>Math.max(a,Math.min(b,v));return[fit(30+(e.clientX-r.left)*660/r.width,40,680),fit(225+(e.clientY-r.top)*500/r.height,235,715)]};
cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
cv.onpointerdown=e=>{if(draft)return;e.preventDefault();pid=e.pointerId;cv.setPointerCapture(pid);draft=[at(e)];draft.w=[11];draft.ts=e.timeStamp};
cv.onpointermove=e=>{if(!draft||e.pointerId!==pid)return;const all=e.getCoalescedEvents?.();for(const ev of all?.length?all:[e])addPoint(draft,at(ev),ev)};
cv.onpointerup=e=>{
  if(!draft||e.pointerId!==pid)return;addPoint(draft,at(e),e);const end=at(e);if(SIM.h(end,draft.at(-1))>0){draft.push(end);draft.w.push(draft.w.at(-1))}const t=draft;draft=null;
  if(t.slice(1).reduce((n,q,i)=>n+SIM.h(q,t[i]),0)<20)return note('Too short. The last route stays.');
  queue=[];give(t,e.timeStamp);
};
const drop=why=>{if(!draft)return;draft=null;note(why+' Your last route stays. Draw again.')};
cv.onpointercancel=cv.onlostpointercapture=()=>drop('Touch interrupted.');
addEventListener('resize',()=>drop('Screen changed.'));
