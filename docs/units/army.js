/* Army tab: the ladder, and which unit you field to attack and defend. Looks only. */
const UNITS=[{n:'Runner',xp:0,hat:'helm'},{n:'Pushpin Knight',xp:60,hat:'pin'},{n:'Inkblot Brute',xp:150},{n:'Quill Lancer',xp:400,hat:'quill'}];
const army={atk:0,def:0};
try{Object.assign(army,JSON.parse(localStorage.getItem('inkArmy')))}catch(e){}
const unitFor=k=>{const u=UNITS[army[k]];return u&&wallet.xp>=u.xp?u:UNITS[0]};
function armyMenu(){
  const pane=document.getElementById('p-army'),xp=wallet.xp,next=UNITS.find(u=>u.xp>xp);
  pane.innerHTML=(next?`<b>${next.xp-xp} XP to ${next.n}</b><progress max="${next.xp}" value="${xp}" style="width:100%"></progress>`:'<b>Every unit unlocked</b>')
    +UNITS.map((u,i)=>`<div style="margin:6px 0">${xp>=u.xp?'✓':'🔒'} ${u.n} · ${TIERS[i].n} look <small>${u.xp} XP</small></div>`).join('')
    +[['atk','Attackers'],['def','Defenders']].map(([k,n])=>`<label style="display:block;margin:6px 0">${n} <select data-k="${k}">${UNITS.map((u,i)=>`<option value="${i}" ${xp<u.xp?'disabled':''} ${unitFor(k)===u?'selected':''}>${u.n}</option>`).join('')}</select></label>`).join('');
  pane.querySelectorAll('select').forEach(s=>s.onchange=()=>{army[s.dataset.k]=+s.value;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}});
}
document.querySelector('[data-p=army]').addEventListener('click',armyMenu);
