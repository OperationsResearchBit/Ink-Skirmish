/* System: presentation. Spot capture ink animation. */
function capture(spot,i,local,col,w,both){
  const t=calm?5000:local,clamp=v=>Math.max(0,Math.min(1,v)),x=spot.x,y=spot.y-42;
  const dot=(px,py,r)=>{ctx.beginPath();ctx.arc(px,py,Math.max(0,r),0,7);ctx.fill()};
  ctx.save();
  if(w<0){ // held: one quiet ripple, nothing changes hands
    const p=clamp(t/800);ctx.globalAlpha=1-p;ctx.strokeStyle='#2b2b2b';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(x,y+12,40+70*p,22+38*p,0,0,7);ctx.stroke();ctx.restore();return;
  }
  const fly=clamp(t/280),pop=clamp((t-280)/450),ease=1-(1-pop)**3;
  for(const k of both?[0,1]:[w]){
    const dir=both?(k?1:-1):0,cx=x+dir*26;ctx.fillStyle=ctx.strokeStyle=col[k];
    if(fly<1){ // the drop and its tail, arcing in
      for(let n=0;n<6;n++){const q=clamp(fly-n*.06);ctx.globalAlpha=.9-n*.13;dot(cx+(dir||(k===side?-.4:.4))*150*(1-q),y-90*Math.sin(q*3.14)+(k===side?110:-110)*(1-q),11-n*1.5)}
      continue;
    }
    ctx.globalCompositeOperation='multiply';
    ctx.globalAlpha=.42; // the stain that stays
    ctx.beginPath();for(let n=0;n<=36;n++){const q=n*.1745,r=(both?36:50)*ease*(1+.2*Math.sin(q*5+i+k)+.14*Math.sin(q*9+i*3));ctx.lineTo(cx+Math.cos(q)*r*1.25,y+Math.sin(q)*r*.8)}ctx.fill();
    ctx.globalAlpha=1-clamp((t-700)/600)*.75; // thrown drops and streaks, fading
    for(let n=0;n<14;n++){
      const q=n*.449+i+k,far=(48+(n*17%34))*ease,px=cx+Math.cos(q)*far*1.3,py=y+Math.sin(q)*far*.85;
      dot(px,py,(2+n%4*1.4)*(1-pop*.35));
      if(n%2){ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+Math.cos(q)*far*.75,y+Math.sin(q)*far*.5);ctx.lineTo(px,py);ctx.stroke()}
    }
    ctx.globalCompositeOperation='source-over';
  }
  captureSparks(x,y,t,clamp,ease,both);
  captureFlag(x,y,t,clamp,col,w,both);
  ctx.restore();
}
