/* System: UI. Units shelf (EAS-001): the six dots first, then current attacker and defender, then the unit list. */
(()=>{
  const s=document.createElement('style');
  s.textContent=`#vault-tray .six{margin:4px 0!important;padding:4px!important;text-align:center}
#vault-tray .six>div{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:3px!important;max-width:none!important;margin:2px 0!important}
@media(min-width:390px){#vault-tray .six>div{grid-template-columns:repeat(6,minmax(0,1fr))!important}}
#vault-tray .six>div>div{min-height:56px!important;overflow-wrap:anywhere}#vault-tray .six>div button{display:none}
#vault-tray .six>div>div>button.add{display:block;width:100%;min-height:56px;border:0;background:none}`;
  document.head.append(s);
  const draw=INK.vaultRenderTray,p=(text,css)=>{const e=document.createElement('p');e.textContent=text;e.style.cssText=css;return e};
  INK.vaultRenderTray=(tray,...a)=>{
    draw(tray,...a);
    if(!armyOpen()){tray.lastChild.before(p(`${gamesPlayed()} of ${ARMY_GAMES} matches`,''));return} // above Open vault
    const top=tray.querySelector('.top'),six=tray.querySelector(':scope>section');
    const row=p(`ATTACKER: ${unitFor('atk').n} · DEFENDER: ${unitFor('def').n}`,'margin:4px 0;padding:6px 8px;border:2px solid #9a7422;border-radius:10px;background:#fdfaf2;font:700 13px Georgia,serif');
    top.after(row);
    if(!six)return;
    six.className='six';row.before(six);
    six.children[1].textContent=six.children[1].textContent.replace('collection display only','saved on this device, no battle effect yet');
    for(const cell of six.lastChild.children){
      if(cell.querySelector('canvas,svg,img'))continue;
      const b=document.createElement('button');b.className='add';b.textContent='Add';
      b.onclick=()=>tray.querySelector('.strip').scrollIntoView({block:'nearest'});
      cell.textContent='';cell.append(b);
    }
  };
})();
