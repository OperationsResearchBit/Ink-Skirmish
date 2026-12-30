/* Finger-paint texture for the Ink skin: pale skin-ridge streaks inside the line, a little broken so paper shows through.
   A dry, broken tail and a wet highlight along one edge; the arrow head stays solid so the direction stays clear. */

function drawStrokes(){
  if(state==='home'||state==='lobby')return;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  if(state==='plan'&&ghost){ // the arrow you just replaced, fading away
    const a=.35*(1-(ghost.at?performance.now()-ghost.at:0)/2000);
    if(a>0){ctx.globalAlpha=a;paintStroke(ctx,ghost.t,Banner.skin())}else ghost=null;
  }
  for(const t of [...Object.values(allies),...strokes]){
    if(Live.has(t))continue; // still wet: the live layer has it
    if(state==='plan'){ctx.globalAlpha=1;CodexContrast.under(ctx,t)}
    ctx.globalAlpha=state!=='plan'?.1:strokes.includes(t)?1:.4;
    paintStroke(ctx,t,strokes.includes(t)?Banner.skin():t.skin|0);
  }
  drawLand();
  if(state==='plan')SquadLinks.plan(ctx,[360,690],SPOTS,team.filter(t=>t.k==='atk'&&!allies[t.name+'atk']),[...Object.values(allies),...strokes].filter(t=>t.k==='atk'&&t.length>1));
  if(state==='plan'){drawFog();drawPreview();allyNames()} // spot-name plaques stay above plan ink and squad marks
  ctx.restore();
  drawScribe();drawMarch();drawBattle();
}
