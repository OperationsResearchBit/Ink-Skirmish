/* System: Presentation. Concept battlefield paint (EAS-029 proposal). Art only. */
(()=>{
const R=[[30,522],[170,530],[270,500],[360,466],[450,494],[560,528],[690,512]];
window.FIELD_ART=c=>{
  const line=(w,col,dy=0,dash=[])=>{c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash);c.beginPath();c.moveTo(R[0][0],R[0][1]+dy);
    for(let i=1;i<6;i++)c.quadraticCurveTo(R[i][0],R[i][1]+dy,(R[i][0]+R[i+1][0])/2,(R[i][1]+R[i+1][1])/2+dy);
    c.lineTo(690,512+dy);c.stroke()};
  c.save();c.fillStyle='#f3e6c6';c.fillRect(30,245,660,500);c.beginPath();c.rect(30,245,660,500);c.clip();c.lineCap=c.lineJoin='round';
  for(const [x,y,r] of [[170,350,95],[550,350,95],[120,660,120],[600,700,110]]){
    const g=c.createRadialGradient(x,y,8,x,y,r);g.addColorStop(0,'rgba(150,150,80,.28)');g.addColorStop(1,'rgba(150,150,80,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
  line(56,'#c9b184');line(44,'#9fc3cf');line(24,'#6f9fbb');
  line(2,'#f6fbfa',-10,[34,26]);line(2,'#f6fbfa',8,[18,34]);
  c.setLineDash([]);
  SCENERY(c);
  c.strokeStyle='#8c7355';c.lineWidth=2;c.beginPath();c.arc(640,305,22,0,7);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?18:30;c.moveTo(640,305);c.lineTo(640+Math.sin(a)*l,305-Math.cos(a)*l)}c.stroke();
  c.fillStyle='#5a4634';c.font='700 14px Georgia';c.textAlign='center';c.fillText('N',640,271);
  c.lineWidth=3;c.strokeRect(38,253,644,484);c.restore();
};
})();
