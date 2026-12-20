/* Fallback: repaint the same DOM layout with 2D calls */
function paintFallback(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,Banner.W,Banner.H);Banner.paint(ctx);
  ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  if(state==='home'||state==='lobby')tides.paint(ctx,720,900);else{ctx.fillStyle='#fffdf4';ctx.fillRect(0,0,720,900)}
  for(const e of sheet.children){
    const s=getComputedStyle(e),x=e.offsetLeft,y=e.offsetTop,w=e.offsetWidth,h=e.offsetHeight;
    ctx.fillStyle=s.backgroundColor;ctx.beginPath();
    const r=Math.min(parseFloat(s.borderRadius)||0,h/2);
    ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h);ctx.fill();
    ctx.fillStyle=s.color;ctx.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;ctx.textAlign='center';ctx.textBaseline='middle';
    const lh=parseFloat(s.lineHeight),top=y+(parseFloat(s.paddingTop)||0);
    e.textContent.split('\n').forEach((t,i)=>ctx.fillText(t,x+w/2,top+lh*(i+.5)));
  }
  if(state==='home')Banner.nameIcon(ctx,'You ('+(wallet.nick||'Alpha')+')',185,488,26,30);
  else if(state==='lobby')Mode.icon(ctx);
  else if(state==='plan'||state==='radio'||state==='done')Banner.icon(ctx,278,710,28);
  drawStrokes();
}
