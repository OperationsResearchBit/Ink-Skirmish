/* Paint splatter and drips: loose drops and runs leaving a label. Used for team orders. Art team. */
function splat(x,y,c,seed){
  ctx.save();ctx.fillStyle=ctx.strokeStyle=c;ctx.lineCap='round';ctx.setLineDash([]);
  for(let a=0;a<14;a++){
    const q=a*2.4+seed,d=55+Math.abs(jit(seed+a,40));
    ctx.beginPath();ctx.arc(x+Math.cos(q)*d*1.5,y-12+Math.sin(q)*d*.5,1.5+Math.abs(jit(a+seed+9,4)),0,7);ctx.fill();
  }
  [-46,8,52].forEach((dx,n)=>{
    const len=14+Math.abs(jit(seed+n+3,26));
    ctx.lineWidth=4-n%2;ctx.beginPath();ctx.moveTo(x+dx,y);ctx.lineTo(x+dx,y+len);ctx.stroke();
    ctx.beginPath();ctx.arc(x+dx,y+len,3.2,0,7);ctx.fill();
  });
  ctx.restore();
}
