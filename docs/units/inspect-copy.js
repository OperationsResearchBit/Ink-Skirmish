/* System: UI. Tagline and description under the inspected unit's name. Text only.
   Hook: in docs/units/army-shelf.js, append unitBlurb(u.n) right after the name. */
function unitBlurb(name){
  const box=document.createElement('div'),c=window.UNIT_COPY&&window.UNIT_COPY[name];
  if(!c)return box;
  box.style.cssText='margin:4px 0 8px;line-height:1.35';
  const t=document.createElement('i'),d=document.createElement('div');
  t.textContent=c[0];d.textContent=c[1];box.append(t,d);
  return box;
}
