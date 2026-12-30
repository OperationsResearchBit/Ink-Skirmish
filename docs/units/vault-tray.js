/* Compact shelf tray rendering. */
INK.vaultRenderTray=function(tray,el,render,d,renderTray,deployed,saveDeploy){
    const x=tray.querySelector('.strip')?.scrollLeft||0;tray.textContent='';
    const top=el('div','',tray);top.className='top';
    el('button','Close',top).onclick=()=>{tray.hidden=true};
    const vaultButton=()=>{
      const b=el('button',`Open vault (${UNITS.length}) · ${wallet.coins|0} coins`,tray);b.style.cssText='min-height:44px;margin-top:6px';
      b.onclick=()=>{tray.hidden=true;render();d.showModal()};
    };
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,tray);vaultButton();return}
    INK.vaultFormation(tray,deployed,renderTray,saveDeploy);
    const strip=el('div','',tray);strip.className='strip';
    UNITS.forEach((u,i)=>INK.vaultCard(u,i,strip,renderTray,el,deployed,saveDeploy));strip.scrollLeft=x;
    vaultButton();
};
