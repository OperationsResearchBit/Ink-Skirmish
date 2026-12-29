/* Green ribbon on the units you field now. */
const isActive=u=>unitFor('atk')===u||unitFor('def')===u;
function ribbon(el,u){
  el.querySelector('.ribbon')?.remove();if(!isActive(u))return;
  const r=document.createElement('span');r.className='ribbon';r.textContent='Active';
  r.style.cssText='position:absolute;top:0;right:0;background:#2f6b3a;color:#fff;font:700 9px Georgia,serif;padding:2px 4px;border-radius:0 6px 0 6px;pointer-events:none';
  el.style.position='relative';el.append(r);
}
