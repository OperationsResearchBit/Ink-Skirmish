/* After a battle: show what you are working toward, or what you just unlocked. */
function drawNext(){
  const xp=wallet.xp,before=xp-((gain&&gain.x)||0);
  const fresh=UNITS.find(u=>u.xp>before&&u.xp<=xp),u=fresh||UNITS.find(u=>u.xp>xp)||UNITS.at(-1);
  const i=UNITS.indexOf(u),left=u.xp-xp;
  runner(62,736,'atk',side?'#2f5bea':'#d92d20',i,u,7);
  ctx.font='900 15px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#16224a';
  ctx.fillText(fresh?`Unlocked: ${u.n}!`:left>0?`Next: ${u.n}`:'Every unit unlocked',92,697);
  const was=gamesPlayed()-1;ctx.fillStyle=armyOpen()?'#d92d20':'#16224a';
  ctx.fillText(was+1===ARMY_GAMES?'ARMY UNLOCKED! Tap your painters on home':armyOpen()?'Army open: tap your painters on home':`Army: ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to unlock`,300,706);
  ctx.fillStyle='#16224a';
  if(left>0){
    ctx.fillText(`${left} XP, ${Math.ceil(left/40)} ${left>40?'wins':'win'} away`,92,716);
    ctx.fillStyle='#dfe2ee';ctx.fillRect(92,728,180,9);
    ctx.fillStyle='#ffb300';ctx.fillRect(92,728,180*xp/u.xp,9);
  }else if(fresh)ctx.fillText('Options > Army to field it',92,716);
}
