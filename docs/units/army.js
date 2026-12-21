/* Your army: pick a unit for attack and for defense. Unlocked by XP, looks only. */
const UNITS=[{n:'Runner',xp:0,hat:'helm'},{n:'Pushpin Knight',xp:60,hat:'pin'},{n:'Inkblot Brute',xp:150},{n:'Quill Lancer',xp:400,hat:'quill'}];
const army={atk:0,def:0};
try{Object.assign(army,JSON.parse(localStorage.getItem('inkArmy')))}catch(e){}
const unitFor=k=>{const u=UNITS[army[k]];return u&&wallet.xp>=u.xp?u:UNITS[0]};
document.body.insertAdjacentHTML('beforeend',`<details id="army" style="position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:6;background:var(--sky);color:var(--ink);border:2px solid;border-radius:14px 4px 16px 5px;padding:6px 12px;font-weight:900"><summary>My army</summary></details>`);
function armyMenu(){
  const d=document.getElementById('army');
  d.querySelectorAll('label').forEach(e=>e.remove());
  for(const [k,n] of [['atk','Attackers'],['def','Defenders']]){
    d.insertAdjacentHTML('beforeend',`<label style="display:block;margin:6px 0">${n} <select>${UNITS.map((u,i)=>`<option value="${i}" ${wallet.xp<u.xp?'disabled':''} ${army[k]===i?'selected':''}>${u.n}${wallet.xp<u.xp?` (${u.xp} XP)`:''}</option>`).join('')}</select></label>`);
    d.lastElementChild.firstElementChild.onchange=e=>{army[k]=+e.target.value;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(x){}};
  }
}
document.getElementById('army').ontoggle=e=>{if(e.target.open)armyMenu()};
