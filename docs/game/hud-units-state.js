/* System: UI. Tells screen readers whether the Units button's tray is open (EAS-023). */
(()=>{
  const dock=document.getElementById('hdock'),row=document.getElementById('hrow');
  const sync=()=>{
    const open=dock.classList.contains('open');
    for(const b of row.children)if(b.textContent==='Units')b.setAttribute('aria-expanded',open);
  };
  new MutationObserver(sync).observe(dock,{attributes:true,attributeFilter:['class']});
  new MutationObserver(sync).observe(row,{childList:true});
  sync();
})();
