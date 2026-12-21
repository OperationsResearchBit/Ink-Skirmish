function drawBattle(){
  if(!battle)return;
  const t=performance.now()-battle.start,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkTrails(t,step);inkBleed(t,step);inkBlots(t,step,col);
  const rank=myTier();
  const seen={},total={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{ // one tidy rank per side per spot: yours below, theirs above
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const path=ours&&o.pts?[home,...o.pts,[spot.x,spot.y]]:[home,[spot.x,spot.y]];
    const f=Math.min(1,t/step),atk=o.k==='atk',[x,y]=atk?along(path,f):[spot.x,spot.y];
    const lane=ours?74:-28,gap=Math.min(30,160/total[g]);
    ctx.save();ctx.translate(x+(j-(total[g]-1)/2)*gap*f,y+lane*(atk?f:1));ctx.scale(.8,.8);
    if(ours)faceBadge(ctx,squad[n%5].f,col[o.team],rank,ACCENTS[squad[n%5].a]);
    runner(0,0,o.k,col[o.team],ours?rank:1,ours?unitFor(o.k):UNITS[0],n*13+(calm||f===1?0:t/160|0));
    ctx.restore();
  });
  SPOTS.forEach((spot,i)=>{
    spotBars(spot,i,t-step*(i+1),col);spotLabel(spot,i,t-step*(i+1),col);
  });
  state==='done'?drawNext():drawLadder();
  ctx.restore();
}
