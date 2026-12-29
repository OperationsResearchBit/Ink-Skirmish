/* Drawing: only the finger that started a stroke can move or finish it. A stroke shorter than MIN_DRAW is a stray tap:
   nothing is sent and the earlier order comes back. */
const MIN_DRAW=20;
const drawn=t=>t.reduce((n,q,i)=>i?n+Math.hypot(q[0]-t[i-1][0],q[1]-t[i-1][1]):0,0);
// A short buzz when the order locks onto a spot.
function buzz(t){
  if(drawn(t)<MIN_DRAW)return;
  const s=spotFor(t),at=s&&!s.far?s.i:-1;
  if(at===t.lock)return;
  if(at>=0)navigator.vibrate?.(14);
  t.lock=at;refresh(); // the sheet repaints only when the target changes
}
view.onpointermove=e=>{
  if(!pen||e.pointerId!==pen.id||state!=='plan')return;
  const all=e.getCoalescedEvents?.(); // every touch sample, not just one per frame
  let moved=0;
  for(const ev of all?.length?all:[e]){const p=pick(ev);if(p)moved+=addPoint(pen,p,ev)}
  const ahead=e.getPredictedEvents?.().at(-1);pen.next=ahead?pick(ahead):null; // drawn on the live layer only, never sent
  if(!moved)return;
  buzz(pen);Sound.ink(moved);
  if(Date.now()-sentAt>100&&drawn(pen)>=MIN_DRAW){sentAt=Date.now();sendOrder(pen)}
};
view.onpointerup=view.onpointercancel=e=>{
  if(!pen||e.pointerId!==pen.id)return;
  Sound.inkEnd();const t=pen;pen=null;t.next=null;if(state!=='plan')return;
  if(e.type==='pointerup'){const p=pick(e);if(p)addPoint(t,p,e)} // the lift point is part of the line
  if(drawn(t)<MIN_DRAW){strokes=strokes.filter(s=>s!==t);if(t.prev)strokes.push(t.prev);ghost=null;InkStrokeFeedback.note(t.prev?'Too short. Your last order stays.':'Too short. Drag further.');InkStrokeFeedback.ripple(e.clientX,e.clientY,t.k==='atk'?'#b8292f':'#1f5aa6')}
  else{const at=spotFor(t);InkStrokeFeedback.note(`${t.k==='atk'?'Attack':'Defend'} order ${t.prev?'replaced':'set'}${at?': '+SPOTS[at.i].n:''}`,!t.prev);delete t.prev;if(ghost)ghost.at=performance.now();sendOrder(t,true);if(strokes.length<2)tool=t.k==='atk'?'def':'atk'}
  render();
};
