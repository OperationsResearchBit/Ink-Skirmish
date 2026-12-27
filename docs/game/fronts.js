/* The front line: who holds ground at Ridge, Bridge and Village. Visual only, read from battle.took.
   A spot you take pushes the line toward them; one they take pushes it toward you. */
function drawFronts(t,step){
  const ease=v=>v*v*(3-2*v);
  const pts=moved=>{
    const p=SPOTS.map((s,i)=>{
      const net=!!battle.took[side][i]-!!battle.took[1-side][i];
      const g=!moved?0:calm?+(t>=step*(i+1)):ease(Math.max(0,Math.min(1,(t-step*(i+1))/600)));
      // Before a result lands, the line leans with whichever side's squads have advanced further.
      const reach=k=>Math.max(0,...battle.orders.filter(o=>o.team===k&&o.k==='atk'&&o.i===i).map(o=>behave(o,t,step).f));
      const lean=moved?(reach(side)-reach(1-side))*40*(1-g):0;
      return[s.x,s.y-lean-net*60*g];
    });
    return[[40,p[0][1]],...p,[680,p.at(-1)[1]]];
  };
  const trace=p=>{
    ctx.beginPath();ctx.moveTo(...p[0]);
    for(let i=1;i<p.length;i++){const [ax,ay]=p[i-1],[bx,by]=p[i],mx=(ax+bx)/2;ctx.bezierCurveTo(mx,ay,mx,by,bx,by)}
  };
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  ctx.setLineDash([10,10]);ctx.strokeStyle='#2b1a10';ctx.lineWidth=2.5;ctx.globalAlpha=.35;trace(pts(false));ctx.stroke(); // where it started
  ctx.setLineDash([]);ctx.globalAlpha=.9;
  const now=pts(true);PixiWash.set(now);
  ctx.strokeStyle='#fbf8f1';ctx.lineWidth=11;trace(now);ctx.stroke();
  ctx.strokeStyle='#2b1a10';ctx.lineWidth=5;trace(now);ctx.stroke();
  ctx.restore();
}
