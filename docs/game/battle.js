function drawBattle(){
  if(!battle)return;
  const t=performance.now()-battle.start,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkBlots(t,step,col);
  const rank=myTier();
  battle.orders.forEach((o,n)=>{
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],side_x=(n%5-2)*30;
    const path=ours&&o.pts?[home,...o.pts,[spot.x,spot.y]]:[home,[spot.x,spot.y]];
    const f=Math.min(1,t/step),atk=o.k==='atk';
    const [x,y]=atk?along(path,f):[spot.x,spot.y+(ours?52:-30)];
    runner(x+side_x,y+(atk?(ours?44:-20)*f:0)+(f<1?Math.sin(t/90+n)*3:0),o.k,col[o.team],rank);
  });
  SPOTS.forEach((spot,i)=>{
    const local=t-step*(i+1);
    if(local>-900&&local<0)for(let k=0;k<10;k++){const a=k*.63+t/120,r=18+(k*7+t/12)%40;dot(spot.x+Math.cos(a)*r,spot.y+Math.sin(a)*r,4,k%2?'#ffd23f':'#ff8a1f')}
    spotBars(spot,i,local,col);spotLabel(spot,i,local,col);
  });
  drawLadder();
  ctx.restore();
}
