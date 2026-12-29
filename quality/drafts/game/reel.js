/* System: UI. Campaign field reel: one chapter's briefing and route, read from CAMP.
   Hook: call campReel(host,i) from a separate action beside the mission's Play control. */
function reelPage(i){
  const s=CAMP[i];
  if(!s)return null;
  return{index:`FIELD DISPATCH ${i+1} / ${CAMP.length}`,title:s.n,copy:s.t,
    spots:s.sp.map(p=>p[0]).join(' · '),scout:SCOUT[s.sc],
    route:'M'+s.sp.map(p=>p[1]+' '+p[2]).join(' L')};
}
function campReel(host,i){
  const p=reelPage(i);
  if(!p||!host)return false;
  const el=(tag,text,css)=>{const e=document.createElement(tag);e.textContent=text;e.style.cssText=css||'';return e};
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),line=document.createElementNS(NS,'path');
  svg.setAttribute('viewBox','0 0 600 380');svg.setAttribute('role','img');svg.setAttribute('aria-label','Illustrative campaign map route');
  svg.style.width='100%';svg.style.height='auto';
  for(const [k,v] of Object.entries({d:p.route,fill:'none',stroke:'#2b2b2b','stroke-width':6,'stroke-linecap':'round',pathLength:1}))line.setAttribute(k,v);
  svg.append(line);
  host.replaceChildren(el('small',p.index),el('h3',p.title,'margin:4px 0'),el('div',p.copy),svg,el('div',p.spots,'font-weight:900'),el('small',p.scout));
  if(line.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    line.style.strokeDasharray=1;
    line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1800,fill:'both'});
  }
  return true;
}
