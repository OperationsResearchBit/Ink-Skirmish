/* System: UI. Field Sandbox buttons, including its entry in the Campaign menu. */
function labBtn(to,text,f,off){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=f;b.disabled=!!off;b.style.cssText='min-height:44px;margin:4px 4px 0 0;padding:0 12px';to.append(b);return b}
function labButton(){
  const b=document.createElement('button');
  b.type='button';b.textContent='⚑ Field Sandbox';
  b.style.cssText='display:block;width:100%;min-height:44px;margin:8px 0;background:#fffdf7;color:#2b2b2b;border:2px dashed #2b2b2b;border-radius:12px;font:700 15px Nunito,sans-serif';
  b.onclick=()=>{b.closest('dialog').close();fieldLab()};
  return b;
}
