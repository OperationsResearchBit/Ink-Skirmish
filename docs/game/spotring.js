/* Spot landmarks and the pen, cut from the art production sheet. Called from paintFallback. */
const MAPART={},MAPART_AT=document.currentScript&&document.currentScript.src||location.href;
for(const n of ['bridge','ridge','village','hq','pen','swirl','splat-red','splat-blue']){MAPART[n]=new Image();MAPART[n].onload=()=>{dirty='paint'};MAPART[n].src=new URL('art-'+n+'.png',MAPART_AT).href}
function landmark(name,x,foot,w){
  const m=MAPART[name.toLowerCase()];if(!m.complete||!m.naturalWidth)return;
  const h=w*m.naturalHeight/m.naturalWidth;ctx.drawImage(m,x-w/2,foot-h,w,h);
}
function spotRings(){
  SPOTS.forEach(s=>landmark(s.n,s.x,s.y-14,s.n==='Ridge'?115:135));
  landmark('hq',360,694,90);
}
