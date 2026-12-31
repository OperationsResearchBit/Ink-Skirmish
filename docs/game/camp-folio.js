/* System: UI. Story-only "View Campaign Folio": the full painting, fit to screen or zoomed. */
(()=>{
  const menu=campMenu;
  const btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;b.style.cssText='min-height:44px;margin:4px 4px 4px 0;padding:0 14px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:700 14px Nunito,sans-serif';return b};
  function view(from){
    const d=document.createElement('dialog'),box=document.createElement('div'),m=new Image();
    d.style.cssText='background:#fbf8f1;border:3px solid #2b2b2b;border-radius:14px;padding:8px;width:94vw;max-width:1000px';
    box.style.cssText='overflow:auto;max-height:70vh';
    m.src=INK.base+'art/folio.webp';m.alt='Eight-chapter campaign folio';const fit='display:block;margin:auto;max-width:100%;max-height:70vh';m.style.cssText=fit;
    m.onerror=()=>box.textContent='The folio painting could not load.';
    const z=btn('Zoom in',()=>{const big=z.textContent==='Zoom in';m.style.cssText=big?'display:block;width:300%;max-width:none':fit;z.textContent=big?'Fit':'Zoom in'});
    box.append(m);d.append(box,z,btn('Close',()=>d.close()));
    d.onclose=()=>{d.remove();from.focus()};document.body.append(d);d.showModal();
  }
  campMenu=()=>{
    menu();
    if(campKey!=='inkCamp8')return;
    const d=[...document.querySelectorAll('dialog')].pop(),b=btn('View Campaign Folio',()=>view(b));
    b.style.display='block';b.style.width='100%';
    d.querySelector('button').after(b);
  };
})();
