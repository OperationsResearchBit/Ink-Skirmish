/* Ink spill: the winner's marker scribbles a taken spot and circles it, drawing on, and it stays.
   Contested spots get both colours. Reduced motion: it just appears. */
function inkBlots(t,step,col){
  SPOTS.forEach((s,i)=>{
    const local=t-step*(i+1),w=[0,1].filter(k=>battle.took[k][i]);
    if(local<0||!w.length)return;
    const g=calm?1:Math.min(1,local/1400);
    ctx.save();ctx.lineCap=ctx.lineJoin='round';
    w.forEach((k,n)=>{
      const cx=s.x+(w.length>1?(n?26:-26):0),seed=i*37+k*11;
      const zig=Array.from({length:29},(_,a)=>{
        const dx=a*6-84,h=56*Math.sqrt(Math.max(.08,1-dx*dx/8100));
        return[cx+dx+(a%2?9:-9),s.y+(a%2?h:-h)];
      });
      const ring=ringPts(cx,s.y,100,70,28);
      ctx.strokeStyle=col[k];
      ctx.globalAlpha=.3;ctx.lineWidth=9;ink(zig.slice(0,Math.max(2,Math.ceil(29*g))),false,seed,7);ctx.stroke();
      ctx.globalAlpha=.9;ctx.lineWidth=4;ink(ring.slice(0,Math.max(2,Math.ceil(28*g))),false,seed+5,5);ctx.stroke();
    });
    ctx.restore();
  });
}
