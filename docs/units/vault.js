/* Unit vault: all dot types as folio cards. Looks only; uses the army's own XP unlocks and saved picks. */
(function(){
  let filter='All';
  const css=document.createElement('style');
  css.textContent=`#vault{width:min(96vw,460px);max-height:82vh;margin:auto auto 0;padding:10px;background:#fdfaf2;color:#2b1e14;border:3px solid #2b1e14;border-radius:18px 18px 0 0;font-family:Georgia,serif}
#vault::backdrop{background:rgba(28,19,12,.6)}#vault button{font:700 11px Georgia,serif;color:#2b1e14;background:#efe6d2;border:1px solid #8c7355;border-radius:10px;padding:5px 9px}
#vault button[aria-pressed=true]{background:#2b1e14;color:#fdfaf2}#vault button:disabled{opacity:.45}
#vault .top{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:-10px;background:#fdfaf2;padding:8px 0;z-index:1}
#vault .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#vault .card{text-align:center;border:1.5px solid #5c4632;border-radius:10px;padding:6px 3px;background:#f6efe0;font-size:12px}
#vault-open{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;font:700 14px Georgia,serif;background:#fdfaf2;color:#2b1e14;border:2px solid #2b1e14;border-radius:18px;padding:8px 16px}`;
  const d=document.createElement('dialog');d.id='vault';
  const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
  function render(){
    d.textContent='';const top=el('div','',d);top.className='top';
    for(const f of ['All','Unlocked','Locked']){const b=el('button',f,top);b.setAttribute('aria-pressed',f===filter);b.onclick=()=>{filter=f;render()}}
    el('button','Close',top).onclick=()=>d.close();
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,d);return}
    const grid=el('div','',d);grid.className='grid';
    UNITS.forEach((u,i)=>{
      const open=wallet.xp>=u.xp;if(filter!=='All'&&open!==(filter==='Unlocked'))return;
      const card=el('div','',grid);card.className='card';card.append(portrait(u,'atk',56,false));el('div',u.n,card).style.fontWeight=700;
      if(!open){el('small',`Unlocks at ${u.xp} XP`,card);return}
      for(const [k,label] of [['atk','Attack'],['def','Guard']]){
        const b=el('button',label,card);b.setAttribute('aria-pressed',unitFor(k)===u);
        b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}const y=d.scrollTop;render();d.scrollTop=y};
      }
    });
  }
  const open=document.createElement('button');open.id='vault-open';open.textContent='Units';
  open.onclick=()=>{render();d.showModal()};
  document.head.append(css);document.body.append(d,open);
})();
