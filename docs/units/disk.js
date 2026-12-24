/* Units as round wooden disks. Rim = team, face = painter rank, shield or arrow = order. Looks only.
   On the map a disk shows the unit's crest; the followed squad and the menus show the full fighter. */
/* [wood, wood edge, grain, linework] for Sketch, Ink line, Ink wash, Masterpiece. */
const WOOD=[['#ecd9b4','#bd9f70','#c9ab78','#776a5c'],['#d9b077','#9b7141','#b98d55','#3b2012'],['#c98a3a','#85561f','#a66c27','#2b1405'],['#4f2f1c','#2c180c','#6b4329','#f3d27a']];
let CREST=false; // set by the battlefield while it draws small map units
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
  if(lv===3)paint(cy,r-6.5,null,'#f3d27a',1.4); // gold-leaf ring
  // order mark on the lower rim: shield to hold, arrowhead to attack
  ctx.translate(14,cy+14);paint(0,8,'#fbf8f1','#2b1405',1.5);
  ctx.fillStyle=color;ctx.fill(new Path2D(k==='atk'?'M0-5L5 4L0 2L-5 4Z':'M-4-4Q0-2 4-4Q5 2 0 5Q-5 2-4-4Z'));
  ctx.restore();
}
