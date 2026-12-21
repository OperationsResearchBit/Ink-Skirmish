/* Skin 0 as a whiteboard marker: one wobbly pass plus a faint second one. Art team. */
Skins.draw[0]=function(ctx,p,w,a){
  Skins.scratch(ctx,p,1.6,7);
  ctx.globalAlpha=a*0.45;ctx.lineWidth=w*0.4;
  Skins.scratch(ctx,p,w*0.7,91);
};
