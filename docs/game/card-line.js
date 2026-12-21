/* Marker line for the share card: wobbles a little and is drawn twice, like a real whiteboard marker. */
function cardLine(c,pts,w,seed){
  const q=[];
  pts.forEach((p,i)=>{
    if(!i)return q.push(p);
    const a=pts[i-1],n=Math.max(1,Math.round(Math.hypot(p[0]-a[0],p[1]-a[1])/18));
    for(let k=1;k<=n;k++)q.push([a[0]+(p[0]-a[0])*k/n,a[1]+(p[1]-a[1])*k/n]);
  });
  c.lineWidth=w;c.lineCap=c.lineJoin='round';
  for(let pass=0;pass<2;pass++){
    c.beginPath();
    q.forEach(([x,y],i)=>{const o=Math.sin(seed+i*1.7+pass*3)*(1+pass)*1.4;i?c.lineTo(x+o,y-o):c.moveTo(x+o,y-o)});
    c.stroke();
  }
}
