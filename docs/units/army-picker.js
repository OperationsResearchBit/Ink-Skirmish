/* System: UI. Builds the Army tab around the shared role and shelf controls. */
function unitPicker(grid=true){
  const box=document.createElement('div'),xp=wallet.xp,next=UNITS.find(u=>u.xp>xp);
  if(!armyOpen()){box.innerHTML='<b>Command training: '+gamesPlayed()+' of '+ARMY_GAMES+' matches</b><p>Learn to send your dots first. Choosing units opens after '+armyLeft()+' more matches.</p>';return box}
  box.innerHTML=(next?'<b>'+ (next.xp-xp)+' XP to '+next.n+'</b><progress max="'+next.xp+'" value="'+xp+'" style="width:100%"></progress>':'<b>Every unit unlocked</b>')+'<div class="duo" style="display:flex;gap:12px;justify-content:center;margin:8px 0"></div><div class="picks"></div><div class="all" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:6px;text-align:center"></div>';
  const duo=box.querySelector('.duo'),show=()=>armyFieldChoices(duo,xp,show);
  show();box.append(cmdPicker(old=>old.replaceWith(cmdPicker(old=>old.replaceWith(cmdPicker())))));
  box.append(squadShop());armySuggestedRows(box,xp,show,grid);return box;
}
