/* System: UI. Drawer state and pointer gesture handling. */
INK.hudDrawer=function($,dock,tab){
  const more=$('hmore'),inner=more.firstElementChild;
  const units=()=>{const t=$('vault-tray');if(t.parentElement!==inner)inner.prepend(t);if(t.hidden)$('vault-open').click()};
  let at='collapsed';
  const heights=()=>({collapsed:0,peek:Math.min(inner.offsetHeight,24+$('vault-tray').offsetHeight+8),expanded:inner.offsetHeight});
  const label=v=>{tab.querySelector('span').textContent=(v==='expanded'?'⌄':'⌃')+' FIELD TRAY'+(v==='peek'?' · PEEK':'');tab.setAttribute('aria-expanded',v!=='collapsed');tab.setAttribute('aria-label','Field tray, '+v)};
  label(at);
  const set=v=>{if(v!=='collapsed'){units();$('opts').hidden=true}at=v;inner.inert=v==='collapsed';dock.classList.toggle('open',v!=='collapsed');dock.dataset.state=v;more.scrollTop=0;more.style.height=heights()[v]+'px';label(v)};
  new ResizeObserver(()=>{if(at!=='collapsed'&&!more.classList.contains('drag'))more.style.height=heights()[at]+'px'}).observe(inner);
  let y=null,id=null,from=0,moved=false;
  tab.onpointerdown=e=>{if(y!==null||e.button)return;id=e.pointerId;units();y=e.clientY;from=more.offsetHeight;moved=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointermove=e=>{if(y===null||e.pointerId!==id)return;const d=y-e.clientY;if(Math.abs(d)>6)moved=true;if(moved){more.classList.add('drag');dock.classList.add('open');more.style.height=Math.max(0,Math.min(inner.offsetHeight,from+d))+'px'}};
  const end=(e,done)=>{if(y===null||e.pointerId!==id)return;const d=y-e.clientY;y=null;more.classList.remove('drag');if(!done)set(at);else if(moved)set(Math.abs(d)<25?at:Math.abs(d)<=80?'peek':d>0?'expanded':'collapsed')};
  tab.onpointerup=e=>end(e,true);tab.onpointercancel=tab.onlostpointercapture=e=>end(e,false);
  tab.onclick=e=>{if(!e.detail||!moved)set(at==='expanded'?'collapsed':'expanded');moved=false};

return {more,inner,set,state:()=>at};
};
