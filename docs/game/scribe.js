/* Video-scribe hand: a marker in a hand, drawn at (x,y) in the current transform. Follows your newest line, then lifts away. */
function markerHand(c,x,y,col,a=1){
  c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(.9);c.lineWidth=2;c.lineJoin=c.lineCap='round';c.strokeStyle='#2b2b2b';
  c.fillStyle='#f1d3bc';c.beginPath();c.roundRect(-17,-210,34,140,14);c.fill();c.stroke();
  c.beginPath();c.ellipse(-17,-96,9,16,.3,0,7);c.fill();c.stroke();
  c.fillStyle=col;c.beginPath();c.roundRect(-6,-82,12,68,3);c.fill();c.stroke();
  c.fillStyle='#2b2b2b';c.beginPath();c.moveTo(-6,-14);c.lineTo(6,-14);c.lineTo(0,0);c.closePath();c.fill();
  c.beginPath();for(const v of[-74,-86,-98]){c.moveTo(6,v);c.lineTo(16,v-3)}c.stroke();c.restore();
}
let scribeAt=0,scribeN=0,scribeP=null;
function drawScribe(){
  const t=strokes.at(-1);if(state!=='plan'||!t||!t.length)return;
  const now=performance.now(),tip=t.at(-1);
  if(t.length!==scribeN||tip!==scribeP){scribeN=t.length;scribeP=tip;scribeAt=now}
  const age=now-scribeAt;if(age>1500)return;
  const lift=Math.max(0,age-900)/6;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  markerHand(ctx,tip[0]+lift*.6,tip[1]-lift*.5,t.k==='atk'?'#d92d20':'#2f5bea',Math.min(1,(1500-age)/500));ctx.restore();
}
