/* After a battle: show what you are working toward, or what you just unlocked. */
function drawNext(){
  const xp=wallet.xp,before=xp-((gain&&gain.x)||0);
  const fresh=UNITS.find(u=>u.xp>before&&u.xp<=xp),u=fresh||UNITS.find(u=>u.xp>xp)||UNITS.at(-1);
  const left=u.xp-xp;
  if(fresh){unlockCard(u);return}
  const v=fit(view.clientWidth,view.clientHeight),dx=Math.max(0,Math.ceil(-v.ox/v.s-Banner.X)-32),w=dx?130:180; // zoomed phones crop the left edge
  runner(62+dx,736,'atk',side?'#2f5bea':'#d92d20',myTier(),u,7);
  ctx.font='900 15px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#16224a';
  ctx.fillText(fresh?`Unlocked: ${u.n}!`:left>0?`Next: ${u.n}`:'Every unit unlocked',92+dx,697);
  const was=gamesPlayed()-1;ctx.fillStyle=armyOpen()?'#d92d20':'#16224a';
  ctx.fillText(was+1===ARMY_GAMES?'ARMY UNLOCKED! Tap your fighters on home':armyOpen()?'Army open: tap your fighters on home':`Army: ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to unlock`,dx?92+dx:300,dx?755:741);
  ctx.fillStyle='#16224a';
  if(left>0){
    ctx.fillText(`${left} XP, ${Math.ceil(left/40)} ${left>40?'wins':'win'}${dx?'':' away'}`,92+dx,716);
    ctx.fillStyle='#dfe2ee';ctx.fillRect(92+dx,728,w,9);
    ctx.fillStyle='#ffb300';ctx.fillRect(92+dx,728,w*xp/u.xp,9);
  }
}
