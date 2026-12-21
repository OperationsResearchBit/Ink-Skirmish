/* Hand-drawn lines: every point wobbles a little, the same way each time for the same seed. */
const jit=(n,a)=>(Math.sin(n*127.1)*43758.5%1)*a;
function ink(pts,closed,seed,amp=1){
  const p=pts.map(([x,y],i)=>[x+jit(seed+i,amp),y+jit(seed+i+57,amp)]);
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  ctx.beginPath();
  ctx.moveTo(...(closed?mid(p.at(-1),p[0]):p[0]));
  p.forEach((q,i)=>{const n=p[i+1]||(closed?p[0]:null);if(n)ctx.quadraticCurveTo(...q,...mid(q,n));else ctx.lineTo(...q)});
}
/* A sketched panel: loose fill plus one pen line around it. */
function inkBox(x,y,w,h,r){
  const c=Math.min(r||6,h/2,w/2),s=x+y*3;
  const pts=[[x,y+c],[x,y],[x+c,y],[x+w/2,y-1],[x+w-c,y],[x+w,y],[x+w,y+c],[x+w+1,y+h/2],[x+w,y+h-c],[x+w,y+h],[x+w-c,y+h],[x+w/2,y+h+1],[x+c,y+h],[x,y+h],[x,y+h-c],[x-1,y+h/2]];
  ink(pts,true,s,4);ctx.fill();
  ctx.save();ctx.strokeStyle='#16224a';ctx.lineWidth=1.6;ctx.globalAlpha=.7;ink(pts,true,s+9,5);ctx.stroke();ctx.restore();
}
