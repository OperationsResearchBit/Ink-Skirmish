function armyMenu(){
  const pane=document.getElementById('p-army');pane.textContent='';pane.append(unitPicker());
  if(armyOpen())warCouncil(pane,wallet.dots?.synergies||{},id=>{tx({t:'synergy',id});wallet.dots.active=id;armyMenu()});
}
document.querySelector('[data-p=army]').addEventListener('click',armyMenu);
