/* System: UI. Practice drawing and buttons. */
const at=e=>{const r=cv.getBoundingClientRect();return[30+(e.clientX-r.left)*660/r.width,225+(e.clientY-r.top)*500/r.height]};
cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);draft=[at(e)]};
cv.onpointermove=e=>{if(draft&&hyp(at(e),draft.at(-1))>6)draft.push(at(e))};
cv.onpointerup=()=>{if(draft?.length>3){path=draft;trail=[];say('Arrow set. The dot heads to its start, then follows it.')}else say('Too short. Draw a longer arrow.');draft=null};
cv.onpointercancel=()=>draft=null;
$('C').onclick=()=>{path=[];d.sprint=false;say('Arrow cancelled. The dot holds here.')};
$('N').onclick=()=>{d.sprint=!d.sprint;say(d.sprint?'Sprint on.':'Sprint off.')};
$('R').onclick=()=>{rally=true;say('Rally: the dot counts double.')};$('S').onclick=()=>{splash=true;say('Ink Splash ready for the first block.')};
$('K').onclick=()=>{glow=!glow;$('K').textContent='Enemy Keep Guard: '+(glow?'on':'off')};$('X').onclick=reset;
reset();requestAnimationFrame(frame);
