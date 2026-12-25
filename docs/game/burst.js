/* Ink particle bursts. Everything is computed from age and a seed, so pause, replay and speed controls just work. */
const InkBurst=(()=>{
  const rnd=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
  return{draw(x,y,age,color,{count=46,reach=150,life=900,seed=1}={}){
    if(calm||age<0||age>life)return;
    const k=age/life,out=1-(1-k)**3;
    ctx.save();ctx.fillStyle=ctx.strokeStyle=color;ctx.lineCap='round';ctx.setLineDash([]);
    for(let i=0;i<count;i++){
      const a=rnd(seed+i)*Math.PI*2,d=(.25+.75*rnd(seed+i+99))*reach*out,r=(2+rnd(seed+i+7)**2*9)*(1-k*.7);
      const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.8+40*k*k*rnd(seed+i+3);
      ctx.globalAlpha=Math.min(1,(1-k)*1.6);
      ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();
      if(i%3===0){ctx.lineWidth=r*.8;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-Math.cos(a)*d*.22*(1-k),py-Math.sin(a)*d*.18*(1-k));ctx.stroke()}
    }
    ctx.restore();
  }};
})();
/* A small camera shake as a spot falls. */
function camShake(t,step){
  if(calm||state!=='radio')return;
  SPOTS.forEach((s,i)=>{
    const age=t-step*(i+1);
    if(age<0||age>420||!(battle.took[0][i]||battle.took[1][i]))return;
    const k=(1-age/420)**2,dx=5*k*Math.sin(age*.085),dy=3*k*Math.cos(age*.11);
    ctx.drawImage(src,Banner.X*2+60,Banner.Y*2+490,1320,1000,30-4*k+dx,245-3*k+dy,660+8*k,500+6*k);
  });
}
