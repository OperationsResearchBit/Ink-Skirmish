/* System: Presentation. trails drawing, part 8 of 12. */
function drawLand(){
  ctx.save();ctx.setLineDash([]);ctx.globalAlpha=1;ctx.strokeStyle='#2b1a10';ctx.lineWidth=2.5;ctx.lineCap='round';
  for(const {k,i} of land){
    const x=SPOTS[i].x+(i===2?-100:100),y=SPOTS[i].y-35;
    if(k==='hill'){
      ctx.fillStyle='rgba(150,110,60,.3)';ctx.beginPath();ctx.moveTo(x-40,y+20);ctx.quadraticCurveTo(x,y-48,x+40,y+20);ctx.fill();ctx.stroke();
      for(let n=0;n<5;n++){ctx.beginPath();ctx.moveTo(x+4+n*6,y-8+n*5);ctx.lineTo(x-2+n*6,y+4+n*4);ctx.stroke()}
    }else for(const [a,b,r] of [[-20,4,15],[4,-10,19],[24,8,14]]){
      ctx.beginPath();ctx.moveTo(x+a,y+b);ctx.lineTo(x+a,y+b+r+9);ctx.stroke();
      ctx.fillStyle='rgba(60,105,65,.55)';ctx.beginPath();ctx.arc(x+a,y+b,r,0,7);ctx.fill();ctx.stroke();
    }
    ctx.fillStyle='#2b1a10';ctx.font="14px 'Permanent Marker',cursive";ctx.textAlign='center';ctx.fillText(k==='hill'?'Hill':'Forest',x,y+44);
  }
  ctx.restore();
}
/* The march: squads set out before the result is decided, and you get one tap. */
var battleMarch=null;
const marchF=()=>calm?.35:.35*Math.min(1,(performance.now()-battleMarch.start)/battleMarch.step);
// Your own squad is the one whose path matches your stroke; teammates share the same kind.
const ownMarch=k=>{const s=strokes.find(t=>t.k===k);if(!s)return;const gap=o=>[0,1].reduce((n,e)=>{const a=s.at(-e),b=(o.pts||[]).at(-e);return n+(b?Math.hypot(a[0]-b[0],a[1]-b[1]):1e4)},0);
  return battleMarch.orders.filter(o=>o.team===side&&o.k===k).sort((a,b)=>gap(a)-gap(b))[0]};
