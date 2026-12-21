/* Draws one painter in loose pen lines. The base is always the team colour. */
const LOOK=[ // line, coat, hat, skin
  ['#8a3b26','#cbb48d','#cbb48d','#cbb48d'],['#2b1a10','#d8c4a0','#d8c4a0','#d8c4a0'],
  ['#2b1a10','#8f8778','#6f675b','#d9b995'],['#2b1a10','#4a6280','#b98a2e','#e0ab7c']];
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
  // life-class shading: hatch the shadow side, touch the lit side with white chalk
  const marks=(c,w,list)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const [a,b,d,e] of list){ctx.moveTo(a,b);ctx.lineTo(d,e)}ctx.stroke()};
  marks(line,.7,[[2,-12,7,-18],[3,-9,9,-16],[5,-8,9,-13],[3,-26,6,-30]]);
  marks('#fff6e0',1.6,[[-5,-19,-6,-13],[-4,-30,-5,-27],[-7,-40,-3,-42]]);
  ctx.restore();
}
