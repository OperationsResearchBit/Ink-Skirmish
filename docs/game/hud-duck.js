/* System: UI. Collapse the tray while drawing. */
INK.hudDucking=function(view,penNow,set,state){
  let ducked=null;
  view.addEventListener('pointerdown',e=>{
    const p=penNow();if(!p||p.id!==e.pointerId)return;
    ducked={id:e.pointerId,was:state()};
    set('collapsed');$('opts').hidden=true;
  });
  const back=e=>{
    if(!ducked||e.pointerId!==ducked.id)return;
    if(ducked.was!=='collapsed')set('peek');ducked=null; // never reopen fully after a stroke
  };
  addEventListener('pointerup',back);addEventListener('pointercancel',back);
};
