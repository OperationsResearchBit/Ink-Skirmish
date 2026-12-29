/* System: UI. Opens a local Codex reference plate in an accessible lightbox. */
(function(global){
  function show(src,caption,alt){
    let u;try{u=new URL(src,location.href)}catch(e){return}
    if(u.origin!==location.origin||!(/\.(webp|svg)$/i).test(u.pathname))return;
    const old=document.getElementById('ink-codex-plate');if(old)old.remove();
    if(!document.getElementById('ink-codex-css')){
      const s=document.createElement('style');s.id='ink-codex-css';
      s.textContent='#ink-codex-plate{max-width:96vw;max-height:94vh;padding:14px;background:#fdfaf2;border:2px solid #d4af37;border-radius:10px;color:#2b2117}#ink-codex-plate::backdrop{background:rgba(24,16,10,.84)}#ink-codex-plate[open]{animation:codex-in 220ms cubic-bezier(.22,1,.36,1)}@keyframes codex-in{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){#ink-codex-plate[open]{animation:none}}';
      document.head.append(s);
    }
    const d=document.createElement('dialog');d.id='ink-codex-plate';d.setAttribute('aria-label','Tactical Codex reference');
    const img=document.createElement('img');img.src=u.href;img.alt=alt||'Tactical Codex illustration';img.decoding='async';img.style.cssText='display:block;max-width:92vw;max-height:78vh;margin:auto';
    const p=document.createElement('p');p.id='ink-codex-caption';p.textContent=caption||'Tactical reference';p.style.cssText='text-align:center;font:600 13px Georgia,serif';d.setAttribute('aria-describedby',p.id);
    const b=document.createElement('button');b.type='button';b.textContent='Close';b.autofocus=true;b.onclick=()=>d.close();
    d.append(img,p,b);d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>d.remove();
    document.body.append(d);d.showModal();
  }
  global.InkCodexPlate={show};
})(window);
