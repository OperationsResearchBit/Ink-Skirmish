/* Skin 0 as a whiteboard marker: one wobbly pass plus a faint second one. Art team. */
Skins.draw[0]=function(ctx,p,w,a){
  ctx.globalAlpha=a*0.12;ctx.lineWidth=w*2.3;Skins.scratch(ctx,p,w*0.5,23); // ink bleed into the paper
  ctx.globalAlpha=a;ctx.lineWidth=w;
  Skins.scratch(ctx,p,1.6,7);
  ctx.globalAlpha=a*0.45;ctx.lineWidth=w*0.4;
  Skins.scratch(ctx,p,w*0.7,91);
};
