function drawBattle(){
  if(!battle)return;
  const t=performance.now()-battle.start,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkBlots(t,step,col);
  const rank=myTier();
  const seen={},total={},key=o=>o.team+o.k+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const path=ours&&o.pts?[home,...o.pts,[spot.x,spot.y]]:[home,[spot.x,spot.y]];
    const f=Math.min(1,t/step),atk=o.k==='atk',[x,y]=atk?along(path,f):[spot.x,spot.y];
    const lane=atk?(ours?52:-28):(ours?94:-70),gap=Math.min(32,190/total[g]);
    runner(x+(j-(total[g]-1)/2)*gap*f,y+lane*(atk?f:1),o.k,col[o.team],ours?rank:1,ours?unitFor(o.k):UNITS[0],n*13+(calm||f===1?0:t/160|0));
  });
  SPOTS.forEach((spot,i)=>{
    const local=t-step*(i+1);
    if(local>-900&&local<0)for(let k=0;k<10;k++){const a=k*.63+t/120,r=18+(k*7+t/12)%40;dot(spot.x+Math.cos(a)*r,spot.y+Math.sin(a)*r,4,k%2?'#ffd23f':'#ff8a1f')}
    spotBars(spot,i,local,col);spotLabel(spot,i,local,col);
  });
  drawLadder();
  ctx.restore();
}
