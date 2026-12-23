/* Spot landmarks and the pen, cut from the art production sheet. Called from paintFallback. */
const ART={},ART_AT=document.currentScript&&document.currentScript.src||location.href;
for(const n of ['bridge','ridge','village','hq','pen']){ART[n]=new Image();ART[n].onload=()=>{dirty='paint'};ART[n].src=new URL('art-'+n+'.png',ART_AT).href}
function landmark(name,x,foot,w){
  const m=ART[name.toLowerCase()];if(!m.complete||!m.naturalWidth)return;
  const h=w*m.naturalHeight/m.naturalWidth;ctx.drawImage(m,x-w/2,foot-h,w,h);
}
function spotRings(){
  SPOTS.forEach(s=>landmark(s.n,s.x,s.y-14,s.n==='Ridge'?115:135));
  landmark('hq',360,694,90);
}
