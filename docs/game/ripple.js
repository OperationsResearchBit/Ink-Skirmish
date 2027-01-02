/* System: presentation. Pen ripple (EAS-028, ?ripple=1). Picture only: passive listeners, never moves pointer input. */
(()=>{
  if(!/[?&]ripple=1(&|$)/.test(location.search)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const view=document.getElementById('view');let last=0,live=0;
  function ring(e){
    if(e.target!==view||state!=='plan'||(e.type==='pointermove'&&(!e.buttons||e.timeStamp-last<70))||live>11)return;
    last=e.timeStamp;live++;
    const d=document.createElement('div');d.className='pen-ripple';d.setAttribute('aria-hidden','true');
    d.style.cssText=`position:fixed;left:${e.clientX-14}px;top:${e.clientY-14}px;width:24px;height:24px;border:2px solid #fff3d0;box-shadow:0 0 0 1px #16224a;border-radius:50%;pointer-events:none;z-index:8`;
    document.body.append(d);
    d.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(1.8)',opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>{d.remove();live--};
  }
  for(const t of ['pointerdown','pointermove'])addEventListener(t,ring,{capture:true,passive:true});
})();
