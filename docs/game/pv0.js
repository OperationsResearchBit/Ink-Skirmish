/* System: presentation. Phone order strip and edge-aware labels. */
function orderStrip(lines){
  let e=$('ostrip');
  if(!e){e=document.createElement('div');e.id='ostrip';e.setAttribute('aria-live','polite');
    e.style.cssText='position:fixed;left:8px;right:8px;bottom:calc(128px + env(safe-area-inset-bottom,0px));z-index:4;max-width:420px;margin:auto;padding:6px 8px;border:2px solid #b08935;border-radius:12px;background:#fbf8f1;font:900 15px/1.4 Nunito,sans-serif;text-align:center;pointer-events:none';
    document.body.append(e)}
  e.hidden=!lines.length;
  const key=lines.join();
  if(e.dataset.key!==key){ // redrawn every few frames
    e.dataset.key=key;
    e.replaceChildren(...lines.map(([txt,c])=>{const d=document.createElement('div');d.textContent=txt;d.style.color=c;return d}));
  }
  const lift=h=>document.documentElement.style.setProperty('--strip',h+'px');lift(0);
  if(!lines.length)return;
  // Short screens: the strip would reach HQ (sheet y 690, plus its label), so it goes under the top bar.
  e.style.top='auto';e.style.bottom='calc(128px + env(safe-area-inset-bottom,0px))';
  const b=view.getBoundingClientRect(),y=pick({clientX:b.left+b.width/2,clientY:e.getBoundingClientRect().top})?.[1];
  if(y<740){e.style.bottom='auto';e.style.top=$('htop').getBoundingClientRect().bottom+4+'px'}else lift(e.offsetHeight);
}
function labelX(x,w,mark=26){
  const box=view.getBoundingClientRect(),at=cx=>pick({clientX:cx,clientY:box.top+box.height/2})?.[0];
  const l=at(Math.max(4,box.left+1))??30,r=at(Math.min(innerWidth-4,box.right-1))??690;
  const pad=12*(r-l)/innerWidth; // 12px clear of the screen edge
  return Math.max(l+pad+w/2,Math.min(x,r-pad-w/2-mark));
}
