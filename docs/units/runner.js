/* Draws one painter in loose pen lines. The base is always the team colour. */
const LOOK=[ // line, coat, hat, skin
  ['#77736c','#fffdf4','#fffdf4','#fffdf4'],['#16224a','#fff','#fff','#fff'],
  ['#16224a','#c9ccd1','#aeb3bb','#f1e6d8'],['#3a2410','#3f6f9f','#e0ad2f','#f4c99a']];
function runner(x,y,k,color,tier,unit,seed){
  const [line,coat,hat,skin]=LOOK[tier];
  const draw=(pts,fill,closed=true,w=1.8)=>{
    const face=w<1.5;
    ink(pts,closed,seed,face?.4:1.8);if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.lineWidth=w;ctx.stroke();
    if(!face){ink(pts,closed,seed+31,2.6);ctx.lineWidth=.6;ctx.stroke()}
  };
  ctx.save();ctx.translate(x,y);ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=line;
  ctx.fillStyle=color;ink([[-16,0],[-5,-5],[12,-4],[17,1],[3,5],[-10,4]],true,seed,3);ctx.fill();
  if(tier>1)draw(SHAPE.cape,color);
  draw([[-4,-9],[-6,-4],[-10,0]],null,false,2.4);draw([[4,-9],[5,-4],[10,0]],null,false,2.4);
  if(unit.hat){draw(SHAPE.body,coat);draw(SHAPE.head,skin);draw(SHAPE[unit.hat],hat)}
  else draw(SHAPE.blot,coat);
  for(const f of [[[-5,-33],[-2,-32]],[[2,-32],[5,-33]],[[-3,-31],[-3,-29]],[[3,-31],[3,-29]],[[0,-30],[1,-27],[0,-27]],[[-3,-25],[0,-24],[3,-25]]])draw(f,null,false,1.1);
  if(k==='atk'){draw(SHAPE.brush,null,false,2.6);draw(SHAPE.tip,color)}else draw(SHAPE.shield,color);
  ctx.restore();
}
