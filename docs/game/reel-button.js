/* System: UI. "Field reel" button that shows a chapter's reel in a dialog.
   Hook: in docs/game/camp-menu.js, after d.append(campCard(...)): d.append(reelButton(i)). */
function reelButton(i){
  const b=document.createElement('button');
  b.type='button';b.textContent='Field reel';b.style.cssText='min-height:44px;margin:-4px 0 8px;padding:0 14px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:700 14px Nunito,sans-serif';
  b.disabled=!(i===0||campSave()[i-1]>0); // same lock as the mission card
  if(b.disabled)b.style.opacity=.45;
  b.onclick=()=>{
    const d=document.createElement('dialog'),host=document.createElement('div'),x=document.createElement('button');
    d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(92vw,360px)';
    x.type='button';x.textContent='Close';x.style.minHeight='44px';
    x.onclick=()=>d.close();d.onclose=()=>{d.remove();b.focus()};
    d.append(host,x);d.setAttribute('aria-label','Field reel');
    if(!campReel(host,i))return;
    document.body.append(d);d.showModal();
  };
  return b;
}
