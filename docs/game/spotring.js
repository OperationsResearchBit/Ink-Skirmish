/* Spot rings: each spot is a double charcoal marker ellipse, the same look as the share card. Called from paintFallback. */
function spotRings(){
  ctx.save();ctx.strokeStyle='#2b2b2b';ctx.lineCap='round';
  SPOTS.forEach((s,i)=>[0,1].forEach(p=>{
    ctx.lineWidth=4-p;ctx.globalAlpha=p?.55:.9;
    ink(ringPts(s.x,s.y,86+p*5,56+p*4,24),true,i*7+p*31,3);ctx.stroke();
  }));
  ctx.lineWidth=3.5;ctx.globalAlpha=.9;ink(ringPts(360,710,58,24,24),true,5,3);ctx.stroke();
  ctx.restore();
}
