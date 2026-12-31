/* System: presentation. The battle river as a soft blue-green wash along RIVER (EAS-016). Looks only, static. */
function drawRiver(){
  const run=(dy,w,col,dash=[])=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(RIVER[0][0],RIVER[0][1]+dy);
    for(let i=1;i<RIVER.length-1;i++){const [x,y]=RIVER[i],[u,v]=RIVER[i+1];ctx.quadraticCurveTo(x,y+dy,(x+u)/2,(y+v)/2+dy)}
    const [x,y]=RIVER.at(-1);ctx.lineTo(x,y+dy);ctx.stroke()};
  const at=x=>{const i=RIVER.findIndex((p,k)=>k&&x<=p[0]),[a,b]=RIVER[i-1],[c,d]=RIVER[i];return b+(d-b)*(x-a)/(c-a)};
  ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();ctx.lineCap=ctx.lineJoin='round';
  run(0,44,'rgba(139,120,84,.22)');run(1,37,'rgba(92,118,104,.45)'); // soft banks
  run(0,32,'#a9c6c2');run(2,22,'rgba(116,160,166,.6)');run(5,11,'rgba(92,136,148,.4)'); // layered pigment
  run(-17,2,'rgba(74,86,70,.45)',[70,26,18,40]);run(17,2.5,'rgba(74,86,70,.45)',[44,30,90,22]); // dry-brush shore
  for(const [x,o,r] of [[120,-4,16],[300,5,20],[470,-3,15],[620,4,19]]){
    const y=at(x)+o,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(232,240,226,.55)');g.addColorStop(1,'rgba(232,240,226,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
  // long current strokes, thick in the middle and tapered at both ends
  for(const [x,o,l,col] of [[50,-6,90,'#eef4ea'],[95,7,70,'#4f7c88'],[185,-2,80,'#4f7c88'],[245,8,95,'#eef4ea'],[335,-7,75,'#eef4ea'],[400,4,100,'#4f7c88'],[520,-6,85,'#eef4ea'],[560,6,70,'#4f7c88']]){
    const y=at(x)+o,v=at(x+l)+o,m=x+l/2,n=at(m)+o;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(m,n-3,x+l,v);ctx.quadraticCurveTo(m,n+1,x,y);ctx.fill()}
  ctx.restore();
}
