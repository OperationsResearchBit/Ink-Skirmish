/* Fallback: repaint the same DOM layout with 2D calls */
const FIELD=new Image();FIELD.onload=()=>{dirty='paint'};
FIELD.src=new URL('battlefield.jpg',(document.currentScript&&document.currentScript.src)||location.href).href;
function paintFallback(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,Banner.W,Banner.H);Banner.paint(ctx);
  ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);
  if(state==='home'||state==='lobby')tides.paint(ctx,720,900);else{ctx.fillStyle='#fbf8f1';ctx.fillRect(0,0,720,900)}
  // once a battle starts, the field is drawn under it, faded so the fighters stand out
  if(FIELD.complete&&FIELD.naturalWidth&&(state==='radio'||state==='done'||(battleMarch&&!battle))){ctx.globalAlpha=.7;ctx.drawImage(FIELD,0,0,720,900);ctx.globalAlpha=1}
  for(const e of sheet.children){
    const s=getComputedStyle(e),x=e.offsetLeft,y=e.offsetTop,w=e.offsetWidth,h=e.offsetHeight;
    ctx.fillStyle=s.backgroundColor;
    if(!/, 0\)$/.test(s.backgroundColor))inkBox(x,y,w,h,parseFloat(s.borderRadius));
    ctx.fillStyle=s.color;ctx.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;ctx.textAlign='center';ctx.textBaseline='middle';
    const lh=parseFloat(s.lineHeight),top=y+(parseFloat(s.paddingTop)||0);
    e.textContent.split('\n').forEach((t,i)=>ctx.fillText(t,x+w/2,top+lh*(i+.5)));
  }
  if(state!=='home'&&state!=='lobby')spotRings();
  if(state==='lobby')Mode.icon(ctx);
  else if(state==='plan'||state==='radio'||state==='done')Banner.icon(ctx,278,710,28);
  drawStrokes();
}
