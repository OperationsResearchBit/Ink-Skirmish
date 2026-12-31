/* System: Presentation. Concept battlefield, off with ?field=0 (EAS-029, from Easel).
   Swaps paper and landmarks; the live river, spots, tokens and hitboxes stay. */
(()=>{
  if(/[?&]field=0(&|$)/.test(location.search))return;
  const river=drawRiver,mark=landmark;
  landmark=(n,...a)=>{if(n!=='Bridge')mark(n,...a)};
  drawRiver=()=>{
    const c=ctx;c.save();c.setLineDash([]);c.fillStyle='#f3e6c6';c.fillRect(30,245,660,500);
    c.beginPath();c.rect(30,245,660,500);c.clip();
    for(const [x,y,r] of [[170,350,95],[550,350,95],[120,660,120],[600,700,110]]){
      const g=c.createRadialGradient(x,y,8,x,y,r);g.addColorStop(0,'rgba(150,150,80,.28)');g.addColorStop(1,'rgba(150,150,80,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
    river();fieldScenery(c);c.setLineDash([]);
    c.strokeStyle='#8c7355';c.lineWidth=2;c.beginPath();c.arc(640,295,22,0,7);
    for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?18:30;c.moveTo(640,295);c.lineTo(640+Math.sin(a)*l,295-Math.cos(a)*l)}c.stroke();
    c.fillStyle='#5a4634';c.font='700 14px Georgia';c.textAlign='center';c.fillText('N',640,262);
    c.lineWidth=3;c.strokeRect(38,253,644,484);c.restore();
  };
})();
