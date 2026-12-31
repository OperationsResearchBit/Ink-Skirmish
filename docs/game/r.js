/* System: presentation. River path and menu backdrop. */
const RIVER=[[30,522],[170,530],[270,500],[360,466],[450,494],[560,528],[690,512]];
function menuFrame(){
  ctx.save();ctx.setTransform(2,0,0,2,0,0);Banner.paint(ctx);ctx.restore();
  tides.paint(ctx,720,900);
  const path=()=>{ctx.beginPath();ctx.moveTo(0,548);ctx.bezierCurveTo(120,512,220,562,360,538);ctx.bezierCurveTo(500,514,600,566,720,530)};
  ctx.save();ctx.lineCap='butt';ctx.setLineDash([]);
  for(const [w,c] of [[40,'#2a3f8f'],[32,'#8fb4ee']]){path();ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}
  path();ctx.lineWidth=2.5;ctx.strokeStyle='#fffdf4';ctx.setLineDash([26,20]);ctx.lineDashOffset=calm?0:-performance.now()/60;ctx.stroke();
  const b=MAPART.bridge;if(b.complete&&b.naturalWidth){const w=150,h=w*b.naturalHeight/b.naturalWidth;ctx.drawImage(b,360-w/2,536-h/2,w,h)}
  ctx.restore();
}
