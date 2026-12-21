/* Draws one painter at (x,y), feet first. The base is always the team colour.
   Attackers carry a brush, defenders a palette shield. */
const LOOK=[
  {line:'#77736c',w:1,coat:'#fffdf4',helm:'#fffdf4',skin:'#fffdf4'},
  {line:'#16224a',w:2,coat:'#ffffff',helm:'#ffffff',skin:'#ffffff'},
  {line:'#16224a',w:2,coat:'#c9ccd1',helm:'#aeb3bb',skin:'#f1e6d8',cape:true},
  {line:'#3a2410',w:2,coat:'#3f6f9f',helm:'#e0ad2f',skin:'#f4c99a',cape:true,gold:true}
];
function runner(x,y,k,color,tier){
  const s=LOOK[tier];
  const put=(p,fill)=>{if(fill){ctx.fillStyle=fill;ctx.fill(p)}ctx.stroke(p)};
  ctx.save();ctx.translate(x,y);ctx.lineCap=ctx.lineJoin='round';
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(0,0,15,5,0,0,7);ctx.fill();
  ctx.strokeStyle=s.line;ctx.lineWidth=s.w;
  if(s.cape)put(PART.cape,color);
  put(PART.legs,s.coat);put(PART.body,s.coat);put(PART.head,s.skin);put(PART.helm,s.helm);
  ctx.lineWidth=1.3;ctx.stroke(PART.face);ctx.lineWidth=2.2;ctx.stroke(PART.eyes);ctx.lineWidth=s.w;
  if(k==='atk'){ctx.lineWidth=3;ctx.stroke(PART.brush);ctx.lineWidth=s.w;put(PART.tip,color)}
  else put(PART.shield,color);
  if(!tier){ctx.translate(1.5,-1);ctx.globalAlpha=.5;ctx.stroke(PART.body);ctx.stroke(PART.helm)}
  if(s.gold){ctx.fillStyle='#ffc62e';for(const [a,b] of[[-15,-38],[14,-52]]){ctx.beginPath();ctx.arc(a,b,2.5,0,7);ctx.fill()}}
  ctx.restore();
}
