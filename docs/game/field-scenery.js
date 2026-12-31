/* System: Presentation. Bridge sketch for the concept field (EAS-029, from Easel). Looks only. */
window.fieldScenery=c=>{
  const draw=(d,fill,col='#6e543c',w=2.5)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
  c.setLineDash([]);
  draw('M328 424L392 424Q380 500 396 560L332 560Q344 500 328 424Z','#e3d2a8');
  for(const x of [326,392]){const d=`M${x} 420q${x<360?16:-12} 74 4 144`;draw(d,null,'#6e543c',11);draw(d,null,'#c9b184',6);c.setLineDash([2,14]);draw(d,null,'#6e543c',7);c.setLineDash([])}
  for(let y=442;y<550;y+=18)draw(`M344 ${y}h32`,null,'rgba(110,84,60,.35)',2);
};
