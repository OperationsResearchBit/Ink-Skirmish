/* System: unit presentation. Draw a disk's emblem or miniature. */
function diskFace(ctx,seed,unit,lv,color,grain,ink0,circle,cy,r){
ctx.save();circle(cy,r-5);ctx.clip();
  ctx.strokeStyle=grain;ctx.lineWidth=1;ctx.globalAlpha=.7;
  for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(-r,cy+i*7);ctx.quadraticCurveTo(0,cy+i*7+(i&1?4:-3),r,cy+i*7+1);ctx.stroke()}
  ctx.globalAlpha=1;
  ctx.translate(boil(seed)*.8,cy+boil(seed+5)*.8);ctx.rotate(boil(seed+9)*.06); // the drawing still boils at 12 frames a second
  const n=ART_NAMES.indexOf(unit.n);
  if(!CREST&&n>=0&&ART.complete&&ART.naturalWidth){
    const s=.46,c=cutout(n%8,(n/8|0)+(n?4:0));
    if(!lv)ctx.filter='grayscale(1) contrast(1.35)';else if(lv===1)ctx.filter='sepia(1) contrast(1.2)';
    ctx.drawImage(c,-c.width*s/2+8,-c.height*s/2,c.width*s,c.height*s); // the figure sits left of centre in its cell
  }else{
    if(lv>1){ctx.fillStyle=unit.c||color;ctx.globalAlpha=lv===3?.9:.55;circle(0,11);ctx.fill();ctx.globalAlpha=1}
    const p=new Path2D(unit.g||'M0-8Q8 2 5 6Q0 11-5 6Q-8 2 0-8Z');
    ctx.scale(1.25,1.25);ctx.strokeStyle=lv>1?'#fff6de':ink0;ctx.lineWidth=lv?2.2:1.3;ctx.stroke(p);
  }
  ctx.restore();
}
