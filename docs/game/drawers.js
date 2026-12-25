/* Slide menus: playback controls tuck into the left edge, and the Options button can be swiped. */
(()=>{
  const gear=document.getElementById('gear'),opts=document.getElementById('opts');
  let y=null,skip=false;
  gear.addEventListener('pointerdown',e=>{y=e.clientY;gear.setPointerCapture(e.pointerId)});
  gear.addEventListener('pointercancel',()=>y=null);
  gear.addEventListener('pointerup',e=>{
    if(y===null)return;
    const dy=e.clientY-y;y=null;
    if(Math.abs(dy)<18)return; // a tap: the normal click handles it
    if((dy<0)===opts.hidden)gear.click();
    skip=true;setTimeout(()=>skip=false,0);
  });
  addEventListener('click',e=>{if(skip&&e.isTrusted&&e.target===gear){e.stopImmediatePropagation();skip=false}},true);

  const replay=document.querySelector('button[aria-label="Replay"]');
  if(!replay)return;
  const bar=replay.parentElement,wrap=document.createElement('div'),tab=document.createElement('button');
  wrap.style.cssText='position:fixed;left:0;z-index:3;display:none;align-items:flex-start';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)wrap.style.transition='transform .25s';
  Object.assign(bar.style,{position:'static',transform:'none',flexDirection:'column',padding:'8px',background:'#f4e8cb',border:'2px solid #b08935',borderLeft:'0',borderRadius:'0 0 12px 0'});
  tab.style.cssText='min-width:32px;min-height:72px;touch-action:none;font:900 18px Nunito,sans-serif;background:#f4e8cb;color:#2b1a10;border:2px solid #b08935;border-left:0;border-radius:0 12px 12px 0';
  tab.setAttribute('aria-label','Playback controls');
  let open=false,x=null,swiped=false;
  const set=v=>{open=v;wrap.style.transform=v?'none':`translateX(-${bar.offsetWidth}px)`;bar.inert=!v;tab.textContent=v?'‹':'›';tab.setAttribute('aria-expanded',v)};
  tab.onpointerdown=e=>{x=e.clientX;swiped=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointerup=e=>{const dx=e.clientX-x;if(Math.abs(dx)>18){swiped=true;set(dx>0)}};
  tab.onclick=()=>{if(!swiped)set(!open);swiped=false};
  document.body.append(wrap);wrap.append(bar,tab);
  const sync=()=>{
    if(wrap.style.top!==bar.style.top)wrap.style.top=bar.style.top;
    const show=bar.style.display==='none'?'none':'flex';
    if(wrap.style.display!==show){wrap.style.display=show;if(show==='flex')set(false)}
  };
  new MutationObserver(sync).observe(bar,{attributes:true,attributeFilter:['style']});
  sync();
})();
