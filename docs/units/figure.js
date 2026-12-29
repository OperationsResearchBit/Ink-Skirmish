/* The team ring says whose fighter it is; guards also carry a team shield. */
function figure(x,y,k,color,name,seed,vet,hop=0){
  const i=ART_NAMES.indexOf(name);if(i<0||!ART.complete||!ART.naturalWidth)return false;
  ctx.save();ctx.translate(x,y);ctx.setLineDash([]);
  ctx.beginPath();ctx.ellipse(0,1,21,7,0,0,7);ctx.globalAlpha=.35;ctx.fillStyle=color;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();
  ctx.save();ctx.translate(boil(seed)*.8,boil(seed+5)*.8-hop);ctx.rotate((seed&1?.035:-.035)+boil(seed+9)*.03);
  const s=78/124,c=cutout(i%8,(i/8|0)+(vet||i?4:0));
  ctx.drawImage(c,-39-PAD*s,-57-PAD*s,c.width*s,c.height*s);ctx.restore();
  if(k!=='atk'){ctx.translate(0,-hop);ctx.fillStyle=color;ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;const p=new Path2D('M8-22Q16-19 24-22Q25-9 16-3Q7-9 8-22Z');ctx.fill(p);ctx.stroke(p)}
  ctx.restore();return true;
}
