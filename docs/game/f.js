/* System: presentation. Paper and DOM fallback renderer details. */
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
function drawFallbackElements(menu){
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
}
