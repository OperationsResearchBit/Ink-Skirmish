/* Draws the ported Easel boards: each shape fades in, in board order. */
const BSTY={l:['#d4c9aa','#8b8168',2],m:['#c0c09a','#898867',2],i:[0,'#514b3f',4],n:[0,'#817862',2],w:['#a9c6cf','#6d8e99',3],
 b:['#b64237','#71332d',2],u:['#426c8d','#243f54',2],t:['#718466','#435a45',2],s:['#f5f5ed','#9aabb0',2],f:['#d56d39','#963f2e',2]};
function drawBoard(c,items,prog){
  const n=prog*items.length;
  items.forEach(([st,d,x,y],i)=>{
    const k=Math.min(1,n-i);if(k<=0)return;
    const [fill,a,line,w]=typeof st==='string'?[BSTY[st][0],1,BSTY[st][1],BSTY[st][2]]:st;
    c.save();c.globalAlpha=a*k;c.translate(x||0,y||0);const p=new Path2D(d);
    if(fill){c.fillStyle=fill;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}c.restore();
  });
}
