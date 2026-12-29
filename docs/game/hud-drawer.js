/* System: UI. Drawer state and pointer gesture handling. */
INK.hudDrawer=function($,dock,tab){
  const more=$('hmore'),inner=more.firstElementChild;
  const units=()=>{const t=$('vault-tray');if(t.parentElement!==inner)inner.prepend(t);if(t.hidden)$('vault-open').click()};
  // Three states: collapsed, peek (units only) and expanded (units, reports, zoom).
  let at='collapsed';
  const heights=()=>({collapsed:0,peek:Math.min(inner.offsetHeight,24+$('vault-tray').offsetHeight+8),expanded:inner.offsetHeight});
  const set=v=>{if(v!=='collapsed'){units();$('opts').hidden=true}at=v;inner.inert=v==='collapsed';dock.classList.toggle('open',v!=='collapsed');dock.dataset.state=v;more.style.height=heights()[v]+'px';tab.querySelector('span').textContent=v==='expanded'?'⌄':'⌃';tab.setAttribute('aria-expanded',v==='expanded')};
  new ResizeObserver(()=>{if(at!=='collapsed'&&!more.classList.contains('drag'))more.style.height=heights()[at]+'px'}).observe(inner);
  let y=null,from=0,moved=false; // the tray follows the finger; a short swipe stops at peek, a long one goes all the way
  tab.onpointerdown=e=>{units();y=e.clientY;from=more.offsetHeight;moved=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointermove=e=>{if(y===null)return;const d=y-e.clientY;if(Math.abs(d)>6)moved=true;if(moved){more.classList.add('drag');dock.classList.add('open');more.style.height=Math.max(0,Math.min(inner.offsetHeight,from+d))+'px'}};
  tab.onpointerup=tab.onpointercancel=e=>{if(y===null)return;const d=y-e.clientY;y=null;more.classList.remove('drag');if(moved)set(Math.abs(d)<25?at:Math.abs(d)<=80?'peek':d>0?'expanded':'collapsed')};
  tab.onclick=()=>{if(!moved)set(at==='expanded'?'collapsed':'expanded');moved=false};

return {more,inner,set,state:()=>at};
};
