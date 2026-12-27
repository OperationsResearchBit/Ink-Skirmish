/* System: Presentation. trails drawing, part 4 of 12. */
function brush(path,f,c,a){
  if(f<=0)return;
  const n=Math.max(2,Math.ceil(f*36)),p=Array.from({length:n},(_,i)=>along(path,f*i/(n-1)));
  ctx.save();ctx.strokeStyle=c;ctx.lineCap=ctx.lineJoin='round';ctx.setLineDash([]);
  for(let i=1;i<n;i++){ctx.globalAlpha=a*(.3+.7*i/n);ctx.lineWidth=2+6*i/n;ctx.beginPath();ctx.moveTo(...p[i-1]);ctx.lineTo(...p[i]);ctx.stroke()}
  const [x,y]=p.at(-1),[u,v]=p[Math.max(0,n-4)],g=Math.atan2(y-v,x-u);
  ctx.globalAlpha=a;ctx.lineWidth=5;ctx.beginPath();
  for(const d of[-.55,.55]){ctx.moveTo(x,y);ctx.quadraticCurveTo(x-13*Math.cos(g+d*.6),y-13*Math.sin(g+d*.6),x-24*Math.cos(g+d),y-24*Math.sin(g+d))}
  ctx.stroke();ctx.restore();
}
/* Draw order first (arrows), then counter order (your defense line). An arrow that meets a guard halts with a cross. */
function inkArrows(t,step,col){
  battle.orders.forEach(o=>{
    if(o.k==='atk'){
      const f=calm?1:Math.min(1,t/(step*.7)),end=o.stop??1,path=pathOf(o);
      brush(path,Math.min(f,end),col[o.team],.7*pathFade(o,t,step));
      if(o.stop!==undefined&&f>=end){const [x,y]=along(path,end);ctx.save();ctx.strokeStyle='#2b1a10';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y-10);ctx.lineTo(x+10,y+10);ctx.moveTo(x+10,y-10);ctx.lineTo(x-10,y+10);ctx.stroke();ctx.restore()}
    }else if(o.team===side&&o.pts){
      const f=calm?1:Math.max(0,Math.min(1,(t-step*.4)/(step*.5)));if(!f)return;
      const p=smooth(o.pts),n=Math.max(2,Math.ceil(p.length*f));
      ctx.save();ctx.strokeStyle=col[o.team];ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=.6*pathFade(o,t,step);ctx.lineWidth=13;ctx.setLineDash([3,17]);
      ctx.beginPath();p.slice(0,n).forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();ctx.restore();
    }
  });
}
