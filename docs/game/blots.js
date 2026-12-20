/* Ink blots: when a spot is revealed, a blot of the winner's ink spreads there and stays (both colours if contested).
   Drawn under the orders and labels. Reduced motion: no spreading, the blot just appears. */
function inkBlots(t,step,col){
  SPOTS.forEach((s,i)=>{
    const local=t-step*(i+1),w=[0,1].filter(k=>battle.took[k][i]);
    if(local<0||!w.length)return;
    const g=calm?1:1-Math.pow(1-Math.min(1,local/450),3);
    ctx.save();ctx.globalAlpha=.4*Math.min(1,g*2);
    w.forEach((k,n)=>{
      const ox=s.x+(w.length>1?(n?14:-14):0);
      ctx.fillStyle=col[k];ctx.beginPath();
      for(let a=0;a<9;a++){
        const r=(34+((i*5+k*3+a*7)%4)*7)*g,cx=ox+Math.cos(a*.7)*r*.55,cy=s.y+Math.sin(a*.7)*r*.55;
        ctx.moveTo(cx+r*.45,cy);ctx.arc(cx,cy,r*.45,0,7);
      }
      ctx.fill();
    });
    ctx.restore();
  });
}
