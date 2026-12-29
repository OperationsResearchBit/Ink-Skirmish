/* Units as round wooden disks. Rim = team, face = painter rank, shield or arrow = order. Looks only.
   On the map a disk shows the unit's crest; the followed squad and the menus show the full fighter. */
function disk(color,tier,unit,seed,k,hop){
  const lv=Math.max(0,Math.min(3,tier|0)),[wood,edge,grain,ink0]=WOOD[lv],cy=-22,r=21;
  const circle=(y,rr)=>{ctx.beginPath();ctx.arc(0,y,rr,0,7)};
  const paint=(y,rr,fill,line,w)=>{circle(y,rr);if(fill){ctx.fillStyle=fill;ctx.fill()}if(line){ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke()}};
  ctx.save();ctx.setLineDash([]);ctx.lineCap=ctx.lineJoin='round';
  ctx.fillStyle='rgba(43,26,16,.3)';ctx.beginPath();ctx.ellipse(3,4,r,8,0,0,7);ctx.fill(); // shadow stays on the paper
  ctx.translate(0,-hop);
  paint(cy+6,r,edge,'#2b1405',2.5); // thickness, with a dark sepia outline so tan wood never melts into parchment
  paint(cy,r,color,'#2b1405',2.5);  // team rim
  paint(cy,r-4.5,wood,'#2b1405',1.2);
  diskFace(ctx,seed,unit,lv,color,grain,ink0,circle,cy,r);
  if(lv===3)paint(cy,r-6.5,null,'#f3d27a',1.4); // gold-leaf ring
  // order mark on the lower rim: shield to hold, arrowhead to attack
  ctx.translate(14,cy+14);paint(0,8,'#fbf8f1','#2b1405',1.5);
  ctx.fillStyle=color;ctx.fill(new Path2D(k==='atk'?'M0-5L5 4L0 2L-5 4Z':'M-4-4Q0-2 4-4Q5 2 0 5Q-5 2-4-4Z'));
  ctx.restore();
}
