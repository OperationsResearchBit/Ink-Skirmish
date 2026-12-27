/* System: Presentation. battle drawing, part 5 of 7. */
// A short ink ring where a squad was stopped, in the colour of the side that stopped it.
function inkHit(x,y,age,color){
  const a=Math.max(0,age/500);ctx.save();ctx.setLineDash([14,7]);ctx.globalAlpha=1-a;ctx.strokeStyle=color;ctx.lineWidth=6-4*a;
  ctx.beginPath();ctx.arc(x,y,calm?36:24+28*a,0,7);ctx.stroke();ctx.restore();
}
// Ink spokes flying outward in the attacker's colour when a squad gets through.
function inkBurst(x,y,age,color){
  const a=Math.max(0,age/500),r=calm?38:26+30*a;ctx.save();ctx.setLineDash([]);ctx.lineCap='round';ctx.globalAlpha=1-a;ctx.strokeStyle=color;ctx.lineWidth=5;
  for(let i=0;i<8;i++){const c=Math.cos(i*Math.PI/4),s=Math.sin(i*Math.PI/4);ctx.beginPath();ctx.moveTo(x+c*r,y+s*r);ctx.lineTo(x+c*(r+14),y+s*(r+14));ctx.stroke()}
  ctx.restore();
}
function bubble(x,y,txt){
  ctx.save();ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=Math.max(20,ctx.measureText(txt).width+14);
  x=Math.max(36+w/2,Math.min(684-w/2,x));y=Math.max(263,Math.min(727,y)); // stay inside the map frame
  ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,20,10);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.fillText(txt,x,y+1);ctx.restore();
}
/* Whiteboard storytelling: one spot at a time gets a marker circle and a plain sentence; each spot keeps its score. */
const NAME=k=>k?'Blue':'Red';
