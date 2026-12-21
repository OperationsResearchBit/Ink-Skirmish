/* The cast as life-class studies: ink lines and sanguine chalk on toned paper. Art team. */
function bust(g,i,color,tier,bold=1){
  const [sx,sy]=[[-.93,1],[1.12,.95],[1,1.02],[-1,.93],[1.06,1.05]][i];
  g.save();g.scale(.18*sx,.18*sy);g.translate(-208,-190);g.lineCap=g.lineJoin='round';
  for(const [d,s,w,f] of STUDY){
    const p=new Path2D(d);
    if(f!=='none'){g.fillStyle=f;g.fill(p)}
    if(s!=='none'){g.strokeStyle=s;g.lineWidth=w*bold*1.5;g.stroke(p)}
  }
  face(g,i,bold);
  if(tier){g.fillStyle=color;g.fill(new Path2D('M168 300Q205 330 248 296L240 322Q222 332 214 330L226 392Q196 362 184 336Z'))}
  g.restore();
}
/* The face behind a soldier on the field: a small toned-paper medallion. */
function faceBadge(g,i,color,tier,accent=color){
  g.save();g.translate(0,-59);
  g.beginPath();g.arc(0,0,15,0,7);g.fillStyle='#cbb48d';g.fill();
  g.lineWidth=2;g.strokeStyle=color;g.stroke();g.clip();
  g.translate(0,1);g.scale(.54,.54);bust(g,i%CAST.length,accent,tier,1.6);g.restore();
}
