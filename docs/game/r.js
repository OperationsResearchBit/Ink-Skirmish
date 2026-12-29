/* System: presentation. River path and menu backdrop. */
const RIVER=[[30,522],[170,530],[270,500],[360,466],[450,494],[560,528],[690,512]];
function drawRiver(){
  const run=(dy,w,col,dash=[])=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(RIVER[0][0],RIVER[0][1]+dy);
    for(let i=1;i<RIVER.length-1;i++){const [x,y]=RIVER[i],[u,v]=RIVER[i+1];ctx.quadraticCurveTo(x,y+dy,(x+u)/2,(y+v)/2+dy)}
    const [x,y]=RIVER.at(-1);ctx.lineTo(x,y+dy);ctx.stroke()};
  ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();ctx.lineCap='round';
  run(0,36,'#6f6a5e');run(0,31,'#c3c6bb'); // banks, then water
  run(-7,2.5,'#7d8079',[34,22]);run(3,2,'#7d8079',[18,30]);run(9,2.5,'#7d8079',[46,26]); // current lines
  ctx.restore();
}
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
