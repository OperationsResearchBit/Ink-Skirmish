/* System: presentation. Contesting-spot ink duel and flags. */
function inkBlots(t,step,col){
  SPOTS.forEach((s,i)=>{
    const at=battle.orders.filter(o=>o.i===i),known=step*(i+1),from=known-step*.55;
    const fight=[0,1].some(k=>at.some(o=>o.team===k&&o.k==='atk')&&at.some(o=>o.team!==k));
    ctx.save();ctx.lineCap=ctx.lineJoin='round';
    if(fight&&!calm&&t>from&&t<known){ // both colours drop in and bloom, like a capture
      const beat=(t-from)/900,p=beat%1,fly=Math.min(1,p/.35),g=Math.max(0,(p-.35)/.65);
      for(const k of [0,1]){
        const d=k===side?-1:1,cx=s.x+d*26,y=s.y-30;
        if(fly<1){ctx.fillStyle=col[k];for(let n=0;n<5;n++){const q=Math.max(0,fly-n*.07);ctx.globalAlpha=.9-n*.15;ctx.beginPath();ctx.arc(cx+d*90*(1-q),y-60*Math.sin(q*3.14),9-n*1.4,0,7);ctx.fill()}ctx.globalAlpha=1}
        else inkBloom(cx,y,col[k],g,32,.45*(1-g),Math.floor(beat)+i+k);
      }
    }
    if(t>=known)[0,1].filter(k=>battle.took[k][i]).forEach((k,n)=>{ // flag of the side that broke through
      const x=s.x+(n?-48:48),y=s.y+18,up=calm?1:Math.min(1,(t-known)/350),w=calm?0:Math.sin(t/160+k)*5;
      ctx.strokeStyle='#2b1a10';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-62*up);ctx.stroke();
      ctx.fillStyle=col[k];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-62*up);ctx.quadraticCurveTo(x+18,y-66*up+w,x+36,y-52*up);ctx.lineTo(x,y-38*up);ctx.closePath();ctx.fill();ctx.stroke();
    });
    ctx.restore();
  });
}
