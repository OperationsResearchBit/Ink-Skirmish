/* Draws one painter in loose pen lines. Levels 1-4 add colour: scarf, weapon, cape, hat. */
const LOOK=[ // line, coat, hat, skin: greys only, so the team colour is the one splash
  ['#77736c','#d8d5cf','#d8d5cf','#e6e3de'],['#222','#c4c2be','#aaa8a4','#e6e3de'],
  ['#1c1c1c','#8c8b88','#6e6d6a','#d2cfca'],['#111','#4e4d4b','#33322f','#ddd9d3']];
function runner(x,y,k,color,tier,unit,seed){
  const [line,coat,hat,skin]=LOOK[tier];
  const draw=(pts,fill,closed=true,w=1.8)=>{
    const face=w<1.5;
    if(fill){ink(pts,closed,seed+13,3.5);ctx.fillStyle=fill;ctx.fill()}ink(pts,closed,seed,face?.4:2.2);ctx.lineWidth=w;ctx.stroke();
    if(!face){ink(pts,closed,seed+31,2.6);ctx.lineWidth=.6;ctx.stroke()}
  };
  ctx.save();ctx.translate(x,y);ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=line;
  ctx.fillStyle='#d8d5cf';ink([[-16,0],[-5,-5],[12,-4],[17,1],[3,5],[-10,4]],true,seed,3);ctx.fill();
  if(tier>1)draw(SHAPE.cape,color);
  draw([[-4,-9],[-6,-4],[-10,0]],null,false,2.4);draw([[4,-9],[5,-4],[10,0]],null,false,2.4);
  if(unit.hat){draw(SHAPE.body,coat);draw(SHAPE.head,skin);draw(SHAPE[unit.hat],tier>2?color:hat)}
  else draw(SHAPE.blot,coat);
  draw([[-7,-23],[0,-20],[8,-23],[7,-18],[-3,-17],[-24,-10],[-19,-22]],color);
  for(const f of [[[-5,-33],[-2,-32]],[[2,-32],[5,-33]],[[-3,-31],[-3,-29]],[[3,-31],[3,-29]],[[0,-30],[1,-27],[0,-27]],[[-3,-25],[0,-24],[3,-25]]])draw(f,null,false,1.1);
  if(k==='atk'){draw(SHAPE.brush,null,false,2.6);draw(SHAPE.tip,tier?color:hat)}else draw(SHAPE.shield,tier?color:hat);
  // life-class shading: hatch the shadow side, touch the lit side with white chalk
  const marks=(c,w,list)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const [a,b,d,e] of list){ctx.moveTo(a,b);ctx.lineTo(d,e)}ctx.stroke()};
  marks(line,.7,[[2,-12,7,-18],[3,-9,9,-16],[5,-8,9,-13],[3,-26,6,-30]]);
  marks('#fff6e0',1.6,[[-5,-19,-6,-13],[-4,-30,-5,-27],[-7,-40,-3,-42]]);
  ctx.restore();
}
