/* System: Presentation. battle drawing, part 4 of 7. */
/* A beaten fighter folds like a scrap of paper for under half a second, over a spreading blot, then stands slumped. */
function crumple(m,age){
  if(calm)return;
  m.fell=age;if(age<450){const f=Math.sin(Math.floor(age*.012)/5.4*Math.PI);m.squat-=.45*f;m.tilt+=.3*f}
}
/* A wavy ink stain with thrown drops, like a spot capture in miniature. */
function inkBloom(x,y,c,g,r,alpha,seed){
  const e=1-(1-g)**3;
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=c;ctx.globalAlpha=alpha;
  ctx.beginPath();for(let n=0;n<=36;n++){const q=n*.1745,d=r*e*(1+.2*Math.sin(q*5+seed)+.14*Math.sin(q*9+seed*3));ctx.lineTo(x+Math.cos(q)*d*1.25,y+Math.sin(q)*d*.8)}ctx.fill();
  for(let n=0;n<9;n++){const q=n*.698+seed,far=r*(1.3+(n*17%10)/20)*e;ctx.beginPath();ctx.arc(x+Math.cos(q)*far*1.3,y+Math.sin(q)*far*.85,2+n%3,0,7);ctx.fill()}
  ctx.restore();
}
function impact(x,y,k,c){inkBloom(x,y,c,k,30,.42*(1-k),x*.01)}
function inkFall(x,y,age,seed,c){inkBloom(x,y+2,c,Math.min(1,age/450),22,.3,seed)}
/* Names the squad you are following. */
function youTag(x,y,k){
  const txt='YOU · '+(k==='atk'?'ATTACK':'GUARD');
  ctx.save();ctx.setLineDash([]);ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(txt).width+18;
  const right=labelX(x+36+w/2,w,0)>=x+36+w/2;x=right?x+36+w/2:x-36-w/2;y-=27; // beside the token, clear of the story card below
  ctx.fillStyle='#ffd45a';ctx.strokeStyle='#2b1a10';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(x-w/2,y-11,w,22,11);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.fillText(txt,x,y+1);ctx.restore();
}
