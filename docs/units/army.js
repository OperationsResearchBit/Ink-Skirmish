function armyMenu(){
  const pane=document.getElementById('p-army');pane.textContent='';pane.append(unitPicker());
  if(armyOpen()&&['home','lobby','done'].includes(state))warCouncil(pane,wallet.dots?.synergies||{},id=>{tx({t:'synergy',id});wallet.dots.active=id;armyMenu()});
}
document.querySelector('[data-p=army]').addEventListener('click',armyMenu);
