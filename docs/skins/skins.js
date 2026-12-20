/* Line skins: cosmetic only. Skins.line(ctx, points, skin, width) draws a path in the current strokeStyle,
   lineWidth, globalAlpha and dash, so team color and the solid-attack / dashed-defense cue never change.
   0 = Ink (plain). Each skin lives in its own file and registers itself in Skins.draw. */
(function(root){
const NAMES=['Ink','Crayon','Pencil','Powder'];
const h=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)-0.5}; // steady noise, no flicker
function scratch(ctx,p,jx,seed){
  ctx.beginPath();
  p.forEach((q,i)=>ctx[i?'lineTo':'moveTo'](q[0]+h(i*7+seed)*jx,q[1]+h(i*7+seed+3)*jx));
  ctx.stroke();
}
const draw={0(ctx,p){ctx.beginPath();ctx.moveTo(...p[0]);for(const q of p)ctx.lineTo(...q);ctx.stroke()}};
function line(ctx,p,skin,w){
  if(!p||p.length<2)return;
  const a=ctx.globalAlpha,lw=ctx.lineWidth;
  (draw[skin]||draw[0])(ctx,p,w,a);
  ctx.globalAlpha=a;ctx.lineWidth=lw;
}
root.Skins={NAMES,line,draw,h,scratch};
})(window);
