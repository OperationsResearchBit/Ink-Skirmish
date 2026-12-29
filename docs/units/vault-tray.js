/* Compact shelf tray rendering. */
INK.vaultRenderTray=function(tray,el,render,d,renderTray){
    const x=tray.querySelector('.strip')?.scrollLeft||0;tray.textContent='';
    const top=el('div','',tray);top.className='top';
    el('button',`Open vault (${UNITS.length}) · ${wallet.coins|0} coins`,top).onclick=()=>{tray.hidden=true;render();d.showModal()};
    el('button','Close',top).onclick=()=>{tray.hidden=true};
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,tray);return}
    formation(tray,renderTray);
    const strip=el('div','',tray);strip.className='strip';
    UNITS.forEach((u,i)=>card(u,i,strip,renderTray));strip.scrollLeft=x;
};
