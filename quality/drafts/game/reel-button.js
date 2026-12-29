/* System: UI. Accessible Field reel dialog; its button must be a sibling of the mission Play button.
   Hook: add reelButton(i) beside each campCard(i), never inside campCard's button. */
function reelButton(i){
  const b=document.createElement('button');
  b.type='button';b.textContent='Field reel';b.setAttribute('aria-haspopup','dialog');
  b.style.cssText='min-height:44px;margin:0 0 8px;padding:8px 12px';
  b.onclick=()=>{
    const d=document.createElement('dialog'),host=document.createElement('section'),x=document.createElement('button');
    const title=document.createElement('h2');
    title.id='field-reel-title';title.textContent='Campaign field reel';
    d.setAttribute('aria-labelledby',title.id);
    d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(92vw,420px);max-height:85vh;overflow:auto';
    x.type='button';x.textContent='Close';x.style.cssText='min-height:44px;padding:8px 16px';
    x.onclick=()=>d.close();
    d.append(title,host,x);
    d.onclose=()=>{d.remove();b.focus()};
    document.body.append(d);
    if(typeof campReel!=='function'||!campReel(host,i)){d.remove();return}
    d.showModal();x.focus();
  };
  return b;
}
