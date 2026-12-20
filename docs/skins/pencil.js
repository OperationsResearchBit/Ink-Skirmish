/* Skin 2, pencil: several thin hatched passes. */
Skins.draw[2]=function(ctx,p,w,a){
  ctx.globalAlpha=a*0.95;ctx.lineWidth=Math.max(1.8,w*0.28);
  const d0=ctx.getLineDash(),e=(w-ctx.lineWidth)*0.8; // keep marks as long as the dashed defense marks
  if(d0.length)ctx.setLineDash([d0[0]+e,Math.max(2,d0[1]-e)]);
  for(let k=0;k<4;k++)Skins.scratch(ctx,p,w*0.45,k*53);
  ctx.setLineDash(d0);
};
