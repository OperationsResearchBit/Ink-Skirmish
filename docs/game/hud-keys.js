/* System: UI. Field tray keys: arrows step Collapsed, Peek, Expanded; Escape closes. */
INK.hudKeys=function(tab,set,state){
  const steps=['collapsed','peek','expanded'];
  tab.addEventListener('keydown',e=>{
    const d=e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0;if(!d)return;
    e.preventDefault();set(steps[Math.max(0,Math.min(2,steps.indexOf(state())+d))]);
  });
  addEventListener('keydown',e=>{
    if(e.key!=='Escape'||state()==='collapsed'||document.querySelector('dialog[open]'))return;
    set('collapsed');tab.focus();
  });
};
