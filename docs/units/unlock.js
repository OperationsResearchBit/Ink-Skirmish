/* System: UI. Army builder: buttons that unlock new faces. */
function unlockButtons(d){
  CAST.forEach((p,i)=>{
    if(owns(i))return;const [coins,xp]=cost(i),b=document.createElement('button'),ok=wallet.coins>=coins&&wallet.xp>=xp;
    b.style.cssText='display:block;margin:6px 0;width:100%';b.textContent=`Unlock ${p.n}: ${coins} coins`+(xp?`, ${xp} XP`:'')+(ok?'':` (have ${wallet.coins})`);b.disabled=!ok;
    b.onclick=()=>{tx({t:'buy',k:'cast',i});b.textContent='Unlocking...';d.onclose=()=>d.remove();d.close();setTimeout(armyBuilder,700)};d.append(b);
  });
}
