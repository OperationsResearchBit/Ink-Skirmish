/* System: Presentation. Bridge, ridge and village sketches (EAS-029 proposal). */
window.SCENERY=c=>{
  const draw=(d,fill,col='#6e543c',w=2.5)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
  c.setLineDash([]);
  draw('M328 424L392 424Q380 500 396 560L332 560Q344 500 328 424Z','#e3d2a8');
  for(const x of [326,392]){const d=`M${x} 420q${x<360?16:-12} 74 ${x<360?4:4} 144`;draw(d,null,'#6e543c',11);draw(d,null,'#c9b184',6);c.setLineDash([2,14]);draw(d,null,'#6e543c',7);c.setLineDash([])}
  for(let y=442;y<550;y+=18)draw(`M344 ${y}h32`,null,'rgba(110,84,60,.35)',2);
  draw('M110 340l35-48 18 24 20-34 45 58M132 310l13-18 9 12M170 304l13-22 14 18',null,'#8c7355');
  for(const [x,y] of [[500,322],[548,296],[590,330]]){
    draw(`M${x-18} ${y}v24h36v-24`,'#efe0bb');draw(`M${x-22} ${y+2}L${x} ${y-18}L${x+22} ${y+2}Z`,'#b98a62');draw(`M${x-4} ${y+24}v-11h8v11`)}
  c.fillStyle='#5a4634';c.font='italic 700 20px Georgia';c.textAlign='center';
  c.fillText('Ridge',170,405);c.fillText('Village',550,386);c.fillText('Bridge',438,470);
};
