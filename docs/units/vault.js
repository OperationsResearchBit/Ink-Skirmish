/* Unit vault: all dot types as folio cards. Looks only; uses the army's own XP unlocks and saved picks. */
(function(){
  let filter='All';
  let deployed=[];
  try{
    const saved=JSON.parse(localStorage.getItem('inkDeploy')||'[]');
    deployed=[...new Set(saved.filter(i=>Number.isInteger(i)&&UNITS[i]&&wallet.xp>=UNITS[i].xp))].slice(0,6);
  }catch(e){}
  const saveDeploy=()=>{try{localStorage.setItem('inkDeploy',JSON.stringify(deployed))}catch(e){}};


  const css=document.createElement('style');
  css.textContent=VAULT_CSS;
  const d=document.createElement('dialog');d.id='vault';
  const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
  function render(){
    d.textContent='';const top=el('div','',d);top.className='top';
    for(const f of ['All','Unlocked','Locked']){const b=el('button',f,top);b.setAttribute('aria-pressed',f===filter);b.onclick=()=>{filter=f;render()}}
    el('button','Close',top).onclick=()=>d.close();
    const title=el('div',`Codex vault · ${UNITS.length} units · ${wallet.coins|0} coins`,top);title.style.cssText='width:100%;text-align:center;font-weight:700';
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,d);return}
    INK.vaultFormation(d,deployed,render,saveDeploy);
    const grid=el('div','',d);grid.className='grid';
    UNITS.forEach((u,i)=>{
      const open=wallet.xp>=u.xp;if(filter!=='All'&&open!==(filter==='Unlocked'))return;
      INK.vaultCard(u,i,grid,()=>{const y=d.scrollTop;render();d.scrollTop=y},el,deployed,saveDeploy);
    });
  }

  const tray=document.createElement('div');tray.id='vault-tray';tray.hidden=true;
  const renderTray=()=>INK.vaultRenderTray(tray,el,render,d,renderTray,deployed,saveDeploy);
  const open=document.createElement('button');open.id='vault-open';open.textContent='Units';
  open.onclick=()=>{tray.hidden=!tray.hidden;if(!tray.hidden)renderTray()};
  document.head.append(css);document.body.append(d,tray,open);
})();
