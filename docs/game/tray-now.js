/* System: UI. Units shelf (EAS-001): current attacker and defender first, slot display after the units. */
(()=>{
  const draw=INK.vaultRenderTray;
  INK.vaultRenderTray=(tray,...a)=>{
    draw(tray,...a);
    if(!armyOpen()){
      const n=document.createElement('p');n.textContent=`${gamesPlayed()} of ${ARMY_GAMES} matches`;tray.append(n);return;
    }
    const row=document.createElement('p');
    row.style.cssText='margin:4px 0;padding:6px 8px;border:2px solid #9a7422;border-radius:10px;background:#fdfaf2;font:700 13px Georgia,serif';
    row.textContent=`ATTACKER: ${unitFor('atk').n} · DEFENDER: ${unitFor('def').n}`;
    tray.querySelector('.top').after(row);
    const slots=tray.querySelector(':scope>section');if(slots)tray.append(slots);
  };
})();
