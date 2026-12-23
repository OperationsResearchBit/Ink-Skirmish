/* After a battle: show what you are working toward, or what you just unlocked. */
function drawNext(){
  const xp=wallet.xp,before=xp-((gain&&gain.x)||0);
  const fresh=UNITS.find(u=>u.xp>before&&u.xp<=xp),u=fresh||UNITS.find(u=>u.xp>xp)||UNITS.at(-1);
  const left=u.xp-xp;
  if(fresh){unlockCard(u);return}
  runner(62,736,'atk',side?'#2f5bea':'#d92d20',myTier(),u,7);
  ctx.font='900 15px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#16224a';
  ctx.fillText(fresh?`Unlocked: ${u.n}!`:left>0?`Next: ${u.n}`:'Every unit unlocked',92,697);
  const was=gamesPlayed()-1;ctx.fillStyle=armyOpen()?'#d92d20':'#16224a';
  ctx.fillText(was+1===ARMY_GAMES?'ARMY UNLOCKED! Tap your fighters on home':armyOpen()?'Army open: tap your fighters on home':`Army: ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to unlock`,300,706);
  ctx.fillStyle='#16224a';
  if(left>0){
    ctx.fillText(`${left} XP, ${Math.ceil(left/40)} ${left>40?'wins':'win'} away`,92,716);
    ctx.fillStyle='#dfe2ee';ctx.fillRect(92,728,180,9);
    ctx.fillStyle='#ffb300';ctx.fillRect(92,728,180*xp/u.xp,9);
  }
}
const QUILL=new Image();QUILL.src=new URL('art-quill.png',document.currentScript&&document.currentScript.src||location.href).href;
/* A codex page that pops up over the victory wash, after the result card has appeared. */
function unlockCard(u){
  const age=calm?9999:gain&&gain.at?performance.now()-gain.at:0,t=Math.min(1,(age-1800)/450);
  if(t<=0)return;
  const k=1+2.7*(t-1)**3+1.7*(t-1)**2; // ease out with a small overshoot
  ctx.save();ctx.translate(360,668);ctx.scale(k,k);ctx.rotate(-.025);
  ctx.fillStyle='#f3e6c4';ctx.strokeStyle='#5a3a22';ctx.lineWidth=3;
  ctx.beginPath();ctx.roundRect(-190,-72,380,144,8);ctx.fill();ctx.stroke();
  ctx.lineWidth=1;ctx.strokeRect(-182,-64,364,128);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2b1a10';
  ctx.font='900 19px Nunito,sans-serif';ctx.fillText(`Unlocked: ${u.n}!`,0,-47,340);
  if(QUILL.complete&&QUILL.naturalWidth)ctx.drawImage(QUILL,-166,-34,150,150*QUILL.naturalHeight/QUILL.naturalWidth);
  runner(95,34,'atk',side?'#2f5bea':'#d92d20',myTier(),u,7);
  ctx.textAlign='center';ctx.fillStyle='#5a3a22';ctx.font='900 12px Nunito,sans-serif';ctx.fillText(armyOpen()?'Options > Army to field it':`Army: ${armyLeft()} more ${armyLeft()>1?'matches':'match'}`,95,54);
  ctx.fillStyle='#e8d5a8';ctx.strokeStyle='#5a3a22';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-150,68,220,26,4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.font='900 13px Nunito,sans-serif';ctx.fillText('New codex discovery',-40,82);
  ctx.restore();
}
