/* System: Presentation. March effects (EAS-025 wakes, EAS-026 lock surge). Draws only; reads your own march orders. */
(()=>{
  if(/[?&]wake=0(&|$)/.test(location.search))return;
  const RGB=['217,45,32','47,90,234'];
  const line=(a,b,rgb,alpha,w)=>{ctx.strokeStyle=`rgba(${rgb},${alpha})`;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()};
  // Both swirls are fixed shapes, so they show nothing about anyone's orders.
  function surge(t){
    [[360,690,-1,side],[360,290,1,1-side]].forEach(([x,y,dir,team])=>{
      ctx.strokeStyle=`rgba(${RGB[team]},${.3*(1-t)})`;ctx.lineWidth=14*(1-t)+2;
      for(let k=0;k<2;k++){const a=t*4*dir+k*Math.PI+(dir<0?-1.6:1.6);ctx.beginPath();ctx.arc(x,y+dir*t*90,18+t*90,a,a+2);ctx.stroke()}});
  }
  window.fxMarch=()=>{
    if(calm)return;
    const f=marchF(),t=(performance.now()-battleMarch.start)/800;
    ctx.save();ctx.lineCap='round';
    if(t<1)surge(Math.max(0,t));
    for(const o of battleMarch.orders){
      if(o.k!=='atk')continue;
      const path=pathOf(o);
      for(let i=1;i<=8;i++){
        const a=Math.max(0,f-.3*(i-1)/8),b=Math.max(0,f-.3*i/8);
        if(a>b)line(along(path,a),along(path,b),RGB[o.team],.34*(1-i/9),34-i*3);
      }
    }
    ctx.restore();
  };
})();
