/* System: presentation. Moving squad preview and lesson stroke. */
function drawScouts(){
  const now=performance.now(),red=side?'#2f5bea':'#d92d20';
  for(const t of strokes){
    const spot=spotFor(t);if(!spot||t===pen)continue;
    const atk=t.k==='atk',c=calm?1:now%3200/3200;
    let x,y,moving=false,squat=1;
    if(atk){
      const go=Math.min(1,c/.4),back=Math.max(0,(c-.75)/.25);
      [x,y]=along(smooth([[360,690],...cleanStroke(t)]),.4*go*(1-back));moving=c<.4||c>.75;
      if(!moving)squat=.88;
    }else{[x,y]=spot.pt;squat=c<.5?.92:1}
    ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.translate(x,y+20);ctx.scale(.85,.85*squat);
    CREST=t.k!==tool;
    runner(0,0,t.k,red,myTier(),unitFor(t.k),moving?now/160|0:7);CREST=false;ctx.restore();
    if(t.k===tool)selectRing(x,y+4); // the squad your next stroke will order
  }
}
function exampleStroke(a,b,color,arrow){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,f=still?1:Math.min(1,performance.now()%2200/1500);
  const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
  ctx.save();ctx.globalAlpha=.75;ctx.strokeStyle=ctx.fillStyle=color;ctx.lineCap='round';ctx.lineWidth=7;ctx.setLineDash([2,14]);
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);
  if(arrow&&f===1){const g=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.beginPath();for(const d of [-.5,.5]){ctx.moveTo(x,y);ctx.lineTo(x-26*Math.cos(g+d),y-26*Math.sin(g+d))}ctx.stroke()}
  if(!still){ctx.fillStyle='#fdfaf2';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,17,0,7);ctx.fill();ctx.stroke()}
  ctx.restore();
}
