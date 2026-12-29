/* A unit's portrait, shown only in your Army screens. Drawn on the hidden game canvas, copied out, then the game repaints. */
function portrait(u,k,size,vet=isVet(k)){
  const c=document.createElement('canvas');c.width=c.height=size*2;c.style.cssText=`width:${size}px;height:${size}px;background:#efe4c8;border:2px solid #2b1a10;border-radius:10px`;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,160,160);ctx.translate(72,140);ctx.scale(2.15,2.15);
  runner(0,0,k,side?'#2f5bea':'#d92d20',myTier(),u,7,vet);ctx.restore();
  c.getContext('2d').drawImage(ctx.canvas,0,0,160,160,0,0,size*2,size*2);refresh();return c;
}
