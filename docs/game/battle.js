function drawBattle(){
  if(!battle)return;
  const t=performance.now()-battle.start,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkBlots(t,step,col);
  battle.orders.forEach((o,n)=>{
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],side_x=(n%5-2)*14;
    const path=ours&&o.pts?[home,...o.pts,[spot.x,spot.y]]:[home,[spot.x,spot.y]];
    for(let u=0;u<4;u++){
      const f=Math.max(0,Math.min(1,t/step-u*.07));
      const [x,y]=o.k==='atk'?along(path,f):[spot.x+(u-1.5)*16,spot.y+(ours?38:-38)];
      dot(x+(o.k==='atk'?side_x*(1-f)+(u-1.5)*14*f:side_x),y+(o.k==='atk'?(ours?24:-24)*f:0)+Math.sin(t/90+u+n)*(f<1?3:1),o.k==='atk'?7:9,col[o.team]);
    }
  });
  SPOTS.forEach((spot,i)=>{
    const local=t-step*(i+1);
    if(local>-900&&local<0)for(let k=0;k<10;k++){const a=k*.63+t/120,r=18+(k*7+t/12)%40;dot(spot.x+Math.cos(a)*r,spot.y+Math.sin(a)*r,4,k%2?'#ffd23f':'#ff8a1f')}
    spotBars(spot,i,local,col);spotLabel(spot,i,local,col);
  });
  ctx.restore();
}
