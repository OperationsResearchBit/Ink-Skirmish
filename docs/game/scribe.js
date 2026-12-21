/* Video-scribe hand: a marker in a hand follows the newest line's tip while you draw, then lifts away. */
let scribeAt=0,scribeN=0,scribeP=null;
function drawScribe(){
  const t=strokes.at(-1);if(state!=='plan'||!t||!t.length)return;
  const now=performance.now(),tip=t.at(-1);
  if(t.length!==scribeN||tip!==scribeP){scribeN=t.length;scribeP=tip;scribeAt=now}
  const age=now-scribeAt;if(age>1500)return;
  const lift=Math.max(0,age-900)/6,col=t.k==='atk'?'#d92d20':'#2f5bea',ink='#2b2b2b';
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  ctx.globalAlpha=Math.min(1,(1500-age)/500);ctx.translate(tip[0]+lift*.6,tip[1]-lift*.5);ctx.rotate(.9);
  ctx.lineWidth=2;ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=ink;
  ctx.fillStyle='#f1d3bc';ctx.beginPath();ctx.roundRect(-17,-210,34,140,14);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(-17,-96,9,16,.3,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-6,-82,12,68,3);ctx.fill();ctx.stroke();
  ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(-6,-14);ctx.lineTo(6,-14);ctx.lineTo(0,0);ctx.closePath();ctx.fill();
  ctx.beginPath();for(const y of[-74,-86,-98]){ctx.moveTo(6,y);ctx.lineTo(16,y-3)}ctx.stroke();
  ctx.restore();
}
