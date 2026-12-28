/* System: UI (sim only). Fixed-step loop, controls and measurements. */
const $=id=>document.getElementById(id),note=t=>$('msg').textContent=t;
let s,raw=[],paused=false,acc=0,last=0,sent=null,latency=null,queue=[],worst=0;
function give(t,stamp){raw=[...t];SIM.order(s,cleanStroke(t));sent=stamp;worst=Math.max(0,...raw.map(q=>SIM.offset(q,s.route)));note('New route. The old one is gone.')}
function reset(){s=SIM.make([360,680],['Free draw','Obstacle'].includes($('sc').value)?[[360,480,30]]:[]);raw=[];queue=[];acc=0;latency=null;worst=0;
  if($('sc').value!=='Free draw'){const lines=scene($('sc').value,+$('seed').value||1);give(lines.shift(),null);queue=lines}
  note('Draw anywhere to redirect the dot.')}
function tick(){
  if(queue.length&&s.t>=2.5)give(queue.shift(),null);
  SIM.step(s);
  if(s.state==='moving'&&!s.lead)s.off=Math.max(s.off,SIM.offset(s.p,s.route));
}
function frame(now){
  acc+=paused?0:Math.min(.25,(now-last)/1000);last=now;
  while(acc>=SIM.DT){tick();acc-=SIM.DT}
  if(sent!==null&&s.t&&SIM.h(s.p,s.prev)>0){latency=now-sent;sent=null}
  paint(s,raw,draft,paused?1:acc/SIM.DT,{raw:$('r').checked,route:$('p').checked,trail:$('t').checked});
  $('m').textContent=`${s.state} · route ${s.len?Math.min(100,Math.round(s.done/s.len*100)):0}% · off route ${s.off.toFixed(1)} · smoothing ${worst.toFixed(1)} · blocks hit ${s.hits} · input ${latency===null?'–':Math.round(latency)+' ms'}`;
  requestAnimationFrame(frame);
}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Resume':'Pause'};
$('step').onclick=()=>{paused=true;$('pause').textContent='Resume';tick()};
$('reset').onclick=$('sc').onchange=$('seed').onchange=reset;
$('cancel').onclick=()=>{s.route=[];s.state='idle';raw=[];queue=[];note('Cancelled. The dot holds here.')};
reset();requestAnimationFrame(frame);
