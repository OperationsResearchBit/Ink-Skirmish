/* System: presentation. Spot capture sparks and flag animation. */
function captureSparks(x,y,t,clamp,ease,both){
if(both&&t>280&&t<1100){ // sparks where the two colours meet
    ctx.globalAlpha=1-clamp((t-700)/400);ctx.fillStyle='#ffc93c';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.2;
    for(const [dx,dy,r] of [[0,-34,11],[-14,-52,6],[16,-48,7]]){
      ctx.beginPath();for(let n=0;n<10;n++){const q=n*.628-1.571,d=n%2?r*.45:r*(.6+.6*ease);ctx.lineTo(x+dx+Math.cos(q)*d,y+dy+Math.sin(q)*d)}ctx.closePath();ctx.fill();ctx.stroke();
    }
  }
}
function captureFlag(x,y,t,clamp,col,w,both){
if(!both){ // winner's flag rises beside the landmark
    const up=clamp((t-600)/400),fx=x+62,base=y+26,top=base-58*up,wave=calm?0:Math.sin(performance.now()/160)*3;
    if(up){ctx.globalAlpha=1;ctx.strokeStyle='#2b1a10';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx,base);ctx.lineTo(fx,top);ctx.stroke();
      ctx.fillStyle=col[w];ctx.beginPath();ctx.moveTo(fx,top);ctx.quadraticCurveTo(fx+14,top+wave,fx+28,top+8);ctx.lineTo(fx,top+17);ctx.closePath();ctx.fill();ctx.stroke()}
  }
}
