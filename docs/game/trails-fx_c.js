/* System: Presentation. trails drawing, part 10 of 12. */
/* Battle effects: tide, flames, ability bursts, veteran glory and the fallen. Looks only. */
const FX_C=['217,45,32','47,91,234'],fxNow=()=>calm?0:performance.now()/1000;
function flame(x,y,h,dir,c){
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-h*.35,y);
  ctx.quadraticCurveTo(x-h*.4,y+dir*h*.5,x+Math.sin(fxNow()*7+x)*h*.3,y+dir*h);
  ctx.quadraticCurveTo(x+h*.45,y+dir*h*.45,x+h*.35,y);ctx.fill();
}
// Each team's tide creeps in from its own edge. A rally makes it surge.
function fxTide(push){
  const t=fxNow();
  [0,1].forEach(k=>{
    const own=k===side,base=own?745:245,dir=own?-1:1,crest=x=>base+dir*(push[k]+9*Math.sin(x/55+t*2+k*3)+5*Math.sin(x/23-t*3));
    ctx.save();ctx.fillStyle=`rgba(${FX_C[k]},.17)`;ctx.beginPath();ctx.moveTo(30,base);
    for(let x=30;x<=690;x+=15)ctx.lineTo(x,crest(x));
    ctx.lineTo(690,base);ctx.fill();
    for(let x=45;x<690;x+=30){
      const h=13+9*Math.abs(Math.sin(t*5+x));
      flame(x,crest(x),h,dir,`rgba(${FX_C[k]},.6)`);flame(x,crest(x),h*.55,dir,'rgba(255,190,50,.85)');
    }
    ctx.restore();
  });
}
function fxUnder(o,x,y,t,step){
  const n=fxNow();ctx.save();ctx.lineCap='round';
  if(o.boost&&o.k==='atk'&&t<step){ // sprint streaks
    const d=o.team===side?1:-1;ctx.strokeStyle=`rgba(${FX_C[o.team]},.8)`;ctx.lineWidth=3;
    for(let i=-2;i<=2;i++){const l=22+14*Math.abs(Math.sin(n*9+i));ctx.beginPath();ctx.moveTo(x+i*7,y+d*18);ctx.lineTo(x+i*9,y+d*(18+l));ctx.stroke()}
  }
  ctx.restore();
}
