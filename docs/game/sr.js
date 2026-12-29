/* System: presentation. Hand-painted ink line texture. */
function ridges(ctx,line,widthAt){
  if(line.length<3)return;
  ctx.save();ctx.fillStyle=ctx.strokeStyle;ctx.strokeStyle='#fbf8f1';
  const alpha=ctx.globalAlpha;
  [-.28,0,.28].forEach((off,r)=>{
    for(let i=1;i<line.length;i++){
      const [x,y]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-y);if(!len)continue;
      const w=widthAt(i),nx=-(v-y)/len*off*w,ny=(u-x)/len*off*w;
      const dry=Math.max(0,Math.min(1,(8-w)/3)); // thin means fast
      if(Skins.h(i*5+r*11)>.32+dry*.4)continue; // gaps
      ctx.globalAlpha=alpha*(.35+dry*.4);ctx.lineWidth=Math.max(1,w*.11);
      ctx.beginPath();ctx.moveTo(x+nx,y+ny);ctx.lineTo(u+nx,v+ny);ctx.stroke();
    }
  });
  // wet sheen along one edge
  ctx.globalAlpha=alpha*.55;ctx.beginPath();
  for(let i=2;i<line.length-3;i++){
    const [x,y]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-y)||1,w=widthAt(i);
    ctx.lineWidth=Math.max(1,w*.14);ctx.moveTo(x+(v-y)/len*w*.36,y-(u-x)/len*w*.36);ctx.lineTo(u+(v-y)/len*w*.36,v-(u-x)/len*w*.36);
  }
  ctx.stroke();
  // dry-brush tail: loose bristle marks trailing off behind the start
  const [a,b]=line,d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/d,dy=(b[1]-a[1])/d,w=Math.max(8,widthAt(1)*2);
  ctx.strokeStyle=ctx.fillStyle;ctx.globalAlpha=alpha*.6;ctx.lineWidth=1.6;ctx.setLineDash([5,3]);
  for(let k=-2;k<=2;k++){const o=k*w/6,n=14+Math.abs(Skins.h(k*13+3))*28;ctx.beginPath();ctx.moveTo(a[0]-dy*o,a[1]+dx*o);ctx.lineTo(a[0]-dy*o-dx*n,a[1]+dx*o-dy*n);ctx.stroke()}
  ctx.restore();
}
