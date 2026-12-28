/* Video-scribe hand: a marker in a hand, drawn at (x,y) in the current transform. Follows your newest line, then lifts away. */
function markerHand(c,x,y,col,a=1){ // the sheet's fountain pen; the nib tip sits on x,y
  const m=MAPART.pen,s=1.2;c.save();c.globalAlpha=a;
  if(m.complete&&m.naturalWidth)c.drawImage(m,x-31*s,y-132*s,m.naturalWidth*s,m.naturalHeight*s);
  c.fillStyle=col;c.beginPath();c.arc(x,y,4,0,7);c.fill();c.restore();
}
let scribeAt=0,scribeN=0,scribeP=null;
function drawScribe(){
  const t=strokes.at(-1);if(state!=='plan'||!t||!t.length||Live.has(t))return;
  if(tallScreen.matches&&t!==pen)return; // upright: a resting pen would cover the Village
  const now=performance.now(),tip=t.at(-1);
  if(t.length!==scribeN||tip!==scribeP){scribeN=t.length;scribeP=tip;scribeAt=now}
  const age=now-scribeAt;if(age>1500)return;
  const lift=Math.max(0,age-900)/6;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  markerHand(ctx,tip[0]+lift*.6,tip[1]-lift*.5,t.k==='atk'?'#d92d20':'#2f5bea',Math.min(1,(1500-age)/500));ctx.restore();
}
