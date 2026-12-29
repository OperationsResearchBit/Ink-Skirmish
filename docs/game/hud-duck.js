/* System: UI. Collapse the tray and fade the bars while drawing. */
document.head.insertAdjacentHTML('beforeend','<style>#htop,#hrow{transition:opacity .18s cubic-bezier(.22,1,.36,1)}html.inking #htop{opacity:.28}html.inking #hrow{opacity:.35}@media(prefers-reduced-motion:reduce){#htop,#hrow{transition:none}}</style>');
INK.hudDucking=function(view,penNow,set,state){
  let ducked=null;const root=document.documentElement;
  view.addEventListener('pointerdown',e=>{
    const p=penNow();if(!p||p.id!==e.pointerId)return;
    ducked={id:e.pointerId,was:state()};root.classList.add('inking');window.Muster?.tuck();
    set('collapsed');$('opts').hidden=true;
  });
  const back=e=>{
    if(!ducked||e.pointerId!==ducked.id)return;
    root.classList.remove('inking');
    if(ducked.was!=='collapsed')set('peek');ducked=null; // never reopen fully after a stroke
  };
  addEventListener('pointerup',back);addEventListener('pointercancel',back);view.addEventListener('lostpointercapture',back);
};
