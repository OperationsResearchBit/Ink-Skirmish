/* Lists the cast in the Army tab. */
document.querySelector('[data-p=army]').addEventListener('click',()=>{
  const pane=document.getElementById('p-army'),t=myTier(),box=document.createElement('div');
  if(!armyOpen()){pane.append(Object.assign(document.createElement('p'),{innerHTML:`<b>Your dot fighters</b><br>Play ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to meet them and build your army.`}));return}
  box.innerHTML='<b>Your dot fighters</b>';
  CAST.forEach((p,i)=>{
    const row=document.createElement('div'),c=document.createElement('canvas'),s=document.createElement('span');
    row.style.cssText='display:flex;gap:10px;align-items:center;margin:8px 0';c.width=72;c.height=88;
    s.innerHTML=`<b>${p.n}</b><br>${p.who}<br><small>${TIERS[t].n}</small>`;const g=c.getContext('2d');g.fillStyle='#cbb48d';g.fillRect(0,0,72,88);g.translate(36,35);g.scale(1.3,1.3);bust(g,i,'#d92d20',t);
    row.append(c,s);box.append(row);
  });
  pane.append(box);
});
