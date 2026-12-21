/* Painter ladder: looks only, never strength. Rank comes from the XP already in the wallet.
   Add ?tier=1..4 to the page address to preview a rank. */
const TIERS=[{n:'Sketch',xp:0},{n:'Ink line',xp:60},{n:'Ink wash',xp:150},{n:'Masterpiece',xp:400}];
function myTier(){
  const q=+new URLSearchParams(location.search).get('tier');
  if(TIERS[q-1])return q-1;
  const xp=(typeof wallet==='object'&&wallet.xp)||0;
  return TIERS.reduce((best,t,i)=>xp>=t.xp?i:best,0);
}
function ladderText(){
  const i=myTier(),next=TIERS[i+1],xp=(typeof wallet==='object'&&wallet.xp)||0;
  return next&&next.xp>xp?`${TIERS[i].n} · ${next.xp-xp} XP to ${next.n}`:TIERS[i].n;
}
function drawLadder(){
  ctx.font='900 15px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.fillStyle='#16224a';ctx.fillText(ladderText(),42,725);
}
