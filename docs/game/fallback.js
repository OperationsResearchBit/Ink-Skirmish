/* The river under the bridge, in sheet coordinates. ink-flow/glue.js reads the same points to make it move. */

/* Menus fly the red, white and blue banner; battles keep the desk. The river crosses the middle under its bridge. */

/* Aged map paper over the battlefield: warm in the middle, browned at the edges, with a few old stains. */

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
  if(FIELD.complete&&FIELD.naturalWidth&&(state==='radio'||state==='done'||(battleMarch&&!battle))){ctx.globalAlpha=.6;const h=FIELD.naturalWidth*500/660;ctx.drawImage(FIELD,0,(FIELD.naturalHeight-h)/2,FIELD.naturalWidth,h,30,245,660,500);ctx.globalAlpha=1}
  drawFallbackElements(menu);
  if(!menu)parchment();
  if(state!=='home'&&state!=='lobby')spotRings();
  if(state==='lobby')Mode.icon(ctx);
  else if(state==='plan'||state==='radio'||state==='done')Banner.icon(ctx,278,710,28);
  drawStrokes();
}
