/* Skin 3, powder: scattered grains. */
Skins.draw[3]=function(ctx,p,w,a){
  const h=Skins.h,dash=ctx.getLineDash(),on=dash.length?dash[0]+w*0.5:1e9,period=dash.length?dash[0]+dash[1]:1e9;
  ctx.fillStyle=ctx.strokeStyle;ctx.globalAlpha=a*0.85;ctx.beginPath();
  let s=0;
  for(let i=1;i<p.length;i++){
    const dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1],d=Math.hypot(dx,dy)||1;
    for(let t=0;t<d;t+=3){
      const pos=s+t;
      if(pos%period>on)continue;
      const x=p[i-1][0]+(dx/d)*t,y=p[i-1][1]+(dy/d)*t,id=Math.floor(pos/3)*5;
      for(let k=0;k<5;k++){
        const ang=h(id+k)*12.6,r=Math.abs(h(id+k+0.5))*(dash.length?0.9:1.7)*w*0.6,g=1.2+Math.abs(h(id+k+0.9))*2.2;
        ctx.moveTo(x+Math.cos(ang)*r+g,y+Math.sin(ang)*r);ctx.arc(x+Math.cos(ang)*r,y+Math.sin(ang)*r,g,0,6.3);
      }
    }
    s+=d;
  }
  ctx.fill();
};
