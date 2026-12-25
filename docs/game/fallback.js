/* The river under the bridge, in sheet coordinates. ink-flow/glue.js reads the same points to make it move. */
const RIVER=[[30,522],[170,530],[270,500],[360,466],[450,494],[560,528],[690,512]];
function drawRiver(){
  const run=(dy,w,col,dash=[])=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(RIVER[0][0],RIVER[0][1]+dy);
    for(let i=1;i<RIVER.length-1;i++){const [x,y]=RIVER[i],[u,v]=RIVER[i+1];ctx.quadraticCurveTo(x,y+dy,(x+u)/2,(y+v)/2+dy)}
    const [x,y]=RIVER.at(-1);ctx.lineTo(x,y+dy);ctx.stroke()};
  ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();ctx.lineCap='round';
  run(0,36,'#6f6a5e');run(0,31,'#c3c6bb'); // banks, then water
  run(-7,2.5,'#7d8079',[34,22]);run(3,2,'#7d8079',[18,30]);run(9,2.5,'#7d8079',[46,26]); // current lines
  ctx.restore();
}
/* Menus fly the red, white and blue banner; battles keep the desk. The river crosses the middle under its bridge. */
function menuFrame(){
  ctx.save();ctx.setTransform(2,0,0,2,0,0);Banner.paint(ctx);ctx.restore();
  tides.paint(ctx,720,900);
  const path=()=>{ctx.beginPath();ctx.moveTo(0,548);ctx.bezierCurveTo(120,512,220,562,360,538);ctx.bezierCurveTo(500,514,600,566,720,530)};
  ctx.save();ctx.lineCap='butt';ctx.setLineDash([]);
  for(const [w,c] of [[40,'#2a3f8f'],[32,'#8fb4ee']]){path();ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}
  path();ctx.lineWidth=2.5;ctx.strokeStyle='#fffdf4';ctx.setLineDash([26,20]);ctx.lineDashOffset=calm?0:-performance.now()/60;ctx.stroke();
  const b=MAPART.bridge;if(b.complete&&b.naturalWidth){const w=150,h=w*b.naturalHeight/b.naturalWidth;ctx.drawImage(b,360-w/2,536-h/2,w,h)}
  ctx.restore();
}
/* Aged map paper over the battlefield: warm in the middle, browned at the edges, with a few old stains. */
function parchment(){
  ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();ctx.globalCompositeOperation='multiply';
  const g=ctx.createRadialGradient(360,495,90,360,495,430);
  g.addColorStop(0,'#fdfaf2');g.addColorStop(.7,'#fbf5e8');g.addColorStop(1,'#e4d6b8'); // warm vellum
  ctx.fillStyle=g;ctx.fillRect(30,245,660,500);
  for(const [x,y,r] of [[110,300,70],[610,660,95],[520,290,45],[170,690,55],[420,590,35]]){
    const s=ctx.createRadialGradient(x,y,r*.2,x,y,r);s.addColorStop(0,'rgba(150,105,55,.16)');s.addColorStop(.85,'rgba(150,105,55,.12)');s.addColorStop(1,'rgba(150,105,55,0)');
    ctx.fillStyle=s;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  ctx.restore();
}
/* Fallback: repaint the same DOM layout with 2D calls */
const FIELD=new Image();FIELD.onload=()=>{dirty='paint'};
FIELD.src=new URL('battlefield.jpg',(document.currentScript&&document.currentScript.src)||location.href).href;
function paintFallback(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,Banner.W,Banner.H);
  ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  const menu=state==='home'||state==='lobby';
  document.documentElement.classList.toggle('menu',menu);
  if(menu)menuFrame();
  // once a battle starts, the field is drawn under it, faded so the fighters stand out
  if(FIELD.complete&&FIELD.naturalWidth&&(state==='radio'||state==='done'||(battleMarch&&!battle))){ctx.globalAlpha=.6;ctx.drawImage(FIELD,30,245,660,500);ctx.globalAlpha=1}
  for(const e of sheet.children){
    if(!menu&&(e.offsetTop<240||e.offsetTop>=750))continue; // the HUD shows these
    const s=getComputedStyle(e),x=e.offsetLeft,y=e.offsetTop,w=e.offsetWidth,h=e.offsetHeight;
    if(!menu&&skinBox(e,x,y,w,h))continue;
    ctx.fillStyle=s.backgroundColor;
    if(!/, 0\)$/.test(s.backgroundColor))inkBox(x,y,w,h,parseFloat(s.borderRadius));
    if(!menu&&e.classList.contains('soft'))drawRiver();
    if(menu&&e.classList.contains('pill')){ctx.fillStyle='#fbf8f1';inkBox(x,y+4,w,h-12,18)} // the coin and level cards
    ctx.fillStyle=s.color;ctx.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;ctx.textAlign='center';ctx.textBaseline='middle';
    const lh=parseFloat(s.lineHeight),top=y+(parseFloat(s.paddingTop)||0);
    e.textContent.split('\n').forEach((t,i)=>ctx.fillText(t,x+w/2,top+lh*(i+.5)));
  }
  if(!menu)parchment();
  if(state!=='home'&&state!=='lobby')spotRings();
  if(state==='lobby')Mode.icon(ctx);
  else if(state==='plan'||state==='radio'||state==='done')Banner.icon(ctx,278,710,28);
  drawStrokes();
}
