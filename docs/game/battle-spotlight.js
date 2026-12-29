/* System: Presentation. battle drawing, part 7 of 7. */
/* Lamplight on the spot being settled: the rest of the table dims, a brass ring closes round it. */
function spotlight(x,y,g){
  ctx.save();ctx.setLineDash([]);
  ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  const veil=ctx.createRadialGradient(x,y,105,x,y,230);
  veil.addColorStop(0,'rgba(28,16,6,0)');veil.addColorStop(1,`rgba(28,16,6,${.34*g})`);
  ctx.fillStyle=veil;ctx.fillRect(30,245,660,500);
  ctx.lineCap='round';
  for(const [w,c] of [[9,'rgba(255,214,110,.35)'],[3.5,'#d9a62e']]){
    ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(x,y,108,-Math.PI/2,-Math.PI/2+Math.PI*2*g);ctx.stroke();
  }
  ctx.restore();
}
