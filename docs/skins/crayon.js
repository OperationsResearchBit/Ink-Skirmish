/* Skin 1, crayon: waxy, uneven passes. */
Skins.draw[1]=function(ctx,p,w,a){
  ctx.globalAlpha=a*0.6;ctx.lineWidth=w*0.55;
  for(let k=0;k<3;k++)Skins.scratch(ctx,p,w*0.5,k*31);
  ctx.globalAlpha=a*0.3;ctx.lineWidth=w*0.9;Skins.scratch(ctx,p,0,0);
};
