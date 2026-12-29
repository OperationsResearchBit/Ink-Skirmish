/* Unit vault: all dot types as folio cards. Looks only; uses the army's own XP unlocks and saved picks. */
(function(){
  let filter='All';
  let deployed=[];
  try{
    const saved=JSON.parse(localStorage.getItem('inkDeploy')||'[]');
    deployed=[...new Set(saved.filter(i=>Number.isInteger(i)&&UNITS[i]&&wallet.xp>=UNITS[i].xp))].slice(0,6);
  }catch(e){}
  const saveDeploy=()=>{try{localStorage.setItem('inkDeploy',JSON.stringify(deployed))}catch(e){}};
  function formation(parent,redraw){
    const wrap=document.createElement('section');
    wrap.style.cssText='margin:8px 0;padding:9px;background:#eee3cc;border:1.5px solid #9b805b;border-radius:12px';
    const head=document.createElement('b');head.textContent='Your six-dot formation';wrap.append(head);
    const note=document.createElement('small');note.textContent=' · '+deployed.length+'/6 selected · collection display only';note.style.display='block';wrap.append(note);
    const grid=document.createElement('div');
    grid.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;max-width:270px;margin:8px auto 0';
    for(let slot=0;slot<6;slot++){
      const cell=document.createElement('div'),i=deployed[slot];
      cell.style.cssText='min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fdfaf2;border:1px dashed #a58a63;border-radius:9px;font-size:10px';
      if(i!==undefined&&UNITS[i]){
        cell.append(portrait(UNITS[i],'atk',40,false));
        const label=document.createElement('span');label.textContent=(slot+1)+'. '+UNITS[i].n;cell.append(label);
        const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>{deployed=deployed.filter(x=>x!==i);saveDeploy();redraw()};cell.append(remove);
      }else{
        const n=document.createElement('b');n.textContent=String(slot+1);n.style.cssText='font-size:20px;color:#9b805b';cell.append(n);
        const label=document.createElement('span');label.textContent='Empty';cell.append(label);
      }
      grid.append(cell);
    }
    wrap.append(grid);parent.append(wrap);
  }
  function toggleDeploy(i,redraw){
    if(wallet.xp<UNITS[i].xp)return;
    if(deployed.includes(i))deployed=deployed.filter(x=>x!==i);
    else if(deployed.length<6)deployed.push(i);
    saveDeploy();redraw();
  }
  const css=document.createElement('style');
  css.textContent=`#vault{width:min(96vw,460px);max-height:82vh;margin:auto auto 0;padding:10px;background:#fdfaf2;color:#2b1e14;border:3px solid #2b1e14;border-radius:18px 18px 0 0;font-family:Georgia,serif}
#vault::backdrop{background:rgba(28,19,12,.6)}#vault button{font:700 11px Georgia,serif;color:#2b1e14;background:#efe6d2;border:1px solid #8c7355;border-radius:10px;padding:5px 9px}
#vault button[aria-pressed=true]{background:#2b1e14;color:#fdfaf2}#vault button:disabled{opacity:.45}
#vault .top{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:-10px;background:#fdfaf2;padding:8px 0;z-index:1}
#vault .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#vault .card{text-align:center;border:1.5px solid #5c4632;border-radius:10px;padding:6px 3px;background:#f6efe0;font-size:12px}
#vault-open{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;font:700 14px Georgia,serif;background:#fdfaf2;color:#2b1e14;border:2px solid #2b1e14;border-radius:18px;padding:8px 16px}
#vault-tray{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:auto;z-index:6;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));background:#efe5cf;color:#2b1e14;border:2px solid #2b1e14;border-radius:16px 16px 0 0;font-family:Georgia,serif}
#vault-tray{transition:transform 260ms cubic-bezier(.22,1,.36,1),visibility 260ms}#vault-tray[hidden]{transform:translateY(105%);visibility:hidden}
@media(prefers-reduced-motion:reduce){#vault-tray{transition:none}}#vault-tray .top{display:flex;justify-content:space-between;margin-bottom:6px}#vault-tray .strip{display:flex;gap:8px;overflow-x:auto}
#vault-tray .card{flex:0 0 108px;text-align:center;border:1.5px solid #5c4632;border-radius:10px;padding:6px 3px;background:#f6efe0;font-size:12px}
#vault-tray button{font:700 11px Georgia,serif;color:#2b1e14;background:#fdfaf2;border:1px solid #8c7355;border-radius:10px;padding:5px 9px}
#vault-tray button[aria-pressed=true]{background:#2b1e14;color:#fdfaf2}`;
  const d=document.createElement('dialog');d.id='vault';
  const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
  function render(){
    d.textContent='';const top=el('div','',d);top.className='top';
    for(const f of ['All','Unlocked','Locked']){const b=el('button',f,top);b.setAttribute('aria-pressed',f===filter);b.onclick=()=>{filter=f;render()}}
    el('button','Close',top).onclick=()=>d.close();
    const title=el('div',`Codex vault · ${UNITS.length} units · ${wallet.coins|0} coins`,top);title.style.cssText='width:100%;text-align:center;font-weight:700';
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,d);return}
    formation(d,render);\n    const grid=el('div','',d);grid.className='grid';
    UNITS.forEach((u,i)=>{
      const open=wallet.xp>=u.xp;if(filter!=='All'&&open!==(filter==='Unlocked'))return;
      card(u,i,grid,()=>{const y=d.scrollTop;render();d.scrollTop=y});
    });
  }
  function card(u,i,parent,redraw){
    const c=el('div','',parent);c.className='card';c.append(portrait(u,'atk',56,false));el('div',u.n,c).style.fontWeight=700;ribbon(c,u);\n    const field=el('button',deployed.includes(i)?'Remove from six':'Add to six',c);\n    field.disabled=wallet.xp<u.xp||(!deployed.includes(i)&&deployed.length>=6);\n    field.setAttribute('aria-pressed',String(deployed.includes(i)));\n    field.onclick=()=>toggleDeploy(i,redraw);
    if(wallet.xp<u.xp){el('small',`Unlocks at ${u.xp} XP`,c);return}
    for(const [k,label] of [['atk','Attack'],['def','Guard']]){
      const b=el('button',label,c);b.setAttribute('aria-pressed',unitFor(k)===u);
      b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}redraw()};
    }
  }
  const tray=document.createElement('div');tray.id='vault-tray';tray.hidden=true;
  function renderTray(){
    const x=tray.querySelector('.strip')?.scrollLeft||0;tray.textContent='';
    const top=el('div','',tray);top.className='top';
    el('button',`Open vault (${UNITS.length}) · ${wallet.coins|0} coins`,top).onclick=()=>{tray.hidden=true;render();d.showModal()};
    el('button','Close',top).onclick=()=>{tray.hidden=true};
    if(!armyOpen()){el('p',`Choosing units opens after ${armyLeft()} more finished ${armyLeft()>1?'matches':'match'}.`,tray);return}
    formation(tray,renderTray);\n    const strip=el('div','',tray);strip.className='strip';
    UNITS.forEach((u,i)=>card(u,i,strip,renderTray));strip.scrollLeft=x;
  }
  const open=document.createElement('button');open.id='vault-open';open.textContent='Units';
  open.onclick=()=>{tray.hidden=!tray.hidden;if(!tray.hidden)renderTray()};
  document.head.append(css);document.body.append(d,tray,open);
})();
