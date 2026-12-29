/* System: UI. Campaign field reel: a non-historical illustration of one chapter's known map.
   Hook: render beside the Play action as a sibling button; never nest buttons. */
function reelPage(i){
  const s=CAMP[i];
  if(!s||!Array.isArray(s.sp)||!s.sp.length)return null;
  const points=s.sp.map(p=>[Number(p[1]),Number(p[2])]);
  if(points.some(p=>!p.every(Number.isFinite)))return null;
  return{index:`FIELD DISPATCH ${i+1} / ${CAMP.length}`,title:s.n,copy:s.t,
    spots:s.sp.map(p=>p[0]).join(' · '),scout:SCOUT[s.sc],
    route:'M'+points.map(p=>p.join(' ')).join(' L')};
}
function campReel(host,i){
  const p=reelPage(i);
  if(!p||!host)return false;
  const el=(tag,text,css)=>{const e=document.createElement(tag);e.textContent=text;e.style.cssText=css||'';return e};
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),line=document.createElementNS(NS,'path');
  svg.setAttribute('viewBox','0 0 600 380');svg.setAttribute('role','img');svg.setAttribute('aria-label','Illustrative route connecting this chapter’s objectives');
  svg.style.cssText='display:block;width:100%;height:auto;max-height:220px';
  for(const [k,v] of Object.entries({d:p.route,fill:'none',stroke:'#2b2b2b','stroke-width':6,'stroke-linecap':'round',pathLength:1}))line.setAttribute(k,v);
  svg.append(line);
  host.replaceChildren(el('small',p.index),el('h3',p.title,'margin:4px 0'),el('p',p.copy),svg,el('strong',p.spots,'display:block'),el('small',p.scout,'display:block;margin-bottom:8px'));
  if(line.animate&&window.matchMedia&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    line.style.strokeDasharray=1;
    line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1800,fill:'both'});
  }
  return true;
}
