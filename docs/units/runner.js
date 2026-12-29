/* Origin is the ground under the dot. Red or blue is the team: ground ring and scarf. */
function runner(x,y,k,color,tier,unit,seed,vet,hop){
  ctx.save();ctx.translate(x,y);disk(color,tier,unit,seed|0,k,hop||0);ctx.restore();
}

/* Splash of colour round an upgraded unit: a soft glow and three orbiting ink drops. */
function aura(x,y,hex){
  const c=hex?[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join():'255,179,0',turn=calm?0:performance.now()/450;
  ctx.save();ctx.translate(x,y-24);
  const g=ctx.createRadialGradient(0,0,6,0,0,38);g.addColorStop(0,`rgba(${c},.6)`);g.addColorStop(1,`rgba(${c},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,38,0,7);ctx.fill();
  ctx.fillStyle=`rgb(${c})`;
  for(let i=0;i<3;i++){const a=turn+i*2.094;ctx.beginPath();ctx.arc(Math.cos(a)*26,Math.sin(a)*12+4,3.2,0,7);ctx.fill()}
  ctx.restore();
}
