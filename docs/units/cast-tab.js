/* Lists the cast in the Army tab. */
document.querySelector('[data-p=army]').addEventListener('click',()=>{
  const pane=document.getElementById('p-army'),t=myTier(),box=document.createElement('div');
  box.innerHTML='<b>Your painters</b>';
  CAST.forEach((p,i)=>{
    const row=document.createElement('div'),c=document.createElement('canvas'),s=document.createElement('span');
    row.style.cssText='display:flex;gap:10px;align-items:center;margin:8px 0';c.width=72;c.height=88;
    s.innerHTML=`<b>${p.n}</b><br>${p.who}<br><small>${TIERS[t].n}</small>`;portrait(c,p,t,i*13);
    row.append(c,s);box.append(row);
  });
  pane.prepend(box);
});
