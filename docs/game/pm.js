/* System: presentation. Select and identify the player's squads. */
/* Teammates share your colour, so your own squads are the orders that end where your strokes ended. */
function isMine(o){
  return o.team===side&&!!o.pts&&strokes.some(t=>{if(t.k!==o.k)return false;const [x,y]=clampPt(sentPts(t).at(-1));return Math.hypot(o.pts.at(-1)[0]-x,o.pts.at(-1)[1]-y)<3});
}
/* A hand-drawn ring that marks the selected squad. */
function selectRing(x,y){
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([9,5]);ctx.lineCap='round';
  for(const [w,c] of [[7,'#2b1a10'],[3.5,'#ffd45a']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.ellipse(x,y,29,29,0,0,7);ctx.stroke()}
  ctx.restore();
}
