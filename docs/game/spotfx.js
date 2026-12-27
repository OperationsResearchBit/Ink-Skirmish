/* One quiet line of numbers per spot, then the result written over the spot's name. */
function spotBars(spot,i,local,col){
  const cnt=(k,tm)=>battle.orders.filter(o=>o.k===k&&o.team===tm&&o.i===i&&o.stop===undefined).length;
  ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  [side,1-side].forEach((tm,row)=>{ // enemy attack on your line is read under your row
    ctx.fillStyle=col[tm];
    ctx.fillText(`${tm?'Red':'Blue'} attack ${cnt('atk',1-tm)} · ${tm?'Blue':'Red'} hold ${cnt('def',tm)}`,spot.x,row?spot.y-86:spot.y+90);
  });
}
/* A small paper tag pinned under a landmark. */
function nameTag(x,y,text,color,g){
  ctx.save();ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const W=(ctx.measureText(text).width+26)*(1.3-.3*g),H=28;
  x=labelX(x,W+8,0);
  ctx.setLineDash([]);ctx.fillStyle='#2b1e14';ctx.strokeStyle=color;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.roundRect(x-W/2,y-H/2,W,H,H/2);ctx.fill();ctx.stroke();
  // Ownership without relying on hue: red gets a second solid ring, blue a dashed one. Text stays cream.
  if(color==='#d92d20'){ctx.beginPath();ctx.roundRect(x-W/2-4,y-H/2-4,W+8,H+8,H/2+4);ctx.stroke()}
  if(color==='#2f5bea'){ctx.setLineDash([6,4]);ctx.beginPath();ctx.roundRect(x-W/2-4,y-H/2-4,W+8,H+8,H/2+4);ctx.stroke()}
  ctx.fillStyle='#fdfaf2';ctx.fillText(text,x,y+1);ctx.restore();
}
function spotLabel(spot,i,local,col){
  if(local<0){nameTag(spot.x,spot.y,spot.n,'#2b2b2b',1);return} // name stays readable over the front line
  const w=battle.took.findIndex(a=>a[i]),both=battle.took[0][i]&&battle.took[1][i];
  const label=both?'Contested':w<0?'Held':w===side?'Captured':'Lost';
  const c=both||w<0?'#2b2b2b':col[w];
  capture(spot,i,local,col,w,both);
  if(local>1400){ // once it has been read, the plaque shrinks to a marker pinned under the landmark
    const g=calm?1:Math.min(1,(local-1400)/300);
    nameTag(spot.x,spot.y,`${spot.n} · ${label}`,c,g);
    return;
  }
  ctx.fillStyle='#fbf8f1';const px=labelX(spot.x,132,0);inkBox(px-66,spot.y-22,132,44,18);
  if(both)swirl(spot,col,local);else{ctx.strokeStyle=c;ctx.lineWidth=3;ink(ringPts(spot.x,spot.y,74,29,24),true,i*13+3,4);ctx.stroke()}
  ctx.fillStyle=c;ctx.font='900 21px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,px,spot.y+1);
}
/* Contested spot: the sheet's red and blue ring, spreading in and then breathing. */
function swirl(spot,col,local){
  const m=MAPART.swirl;if(!m.complete||!m.naturalWidth)return;
  const t=calm?5000:local,k=Math.min(1,t/500),s=(.6+.4*k)*(calm?1:1+.025*Math.sin(t/220)),w=196*s,h=w*m.naturalHeight/m.naturalWidth;
  ctx.save();ctx.globalAlpha=k;ctx.globalCompositeOperation='multiply';
  ctx.drawImage(m,spot.x-w/2,spot.y-14-h/2,w,h);ctx.restore();
}
/* Zone capture: ink drops fly in, burst over the landmark, soak in, then the winner's flag goes up. */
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
  if(both&&t>280&&t<1100){ // sparks where the two colours meet
    ctx.globalAlpha=1-clamp((t-700)/400);ctx.fillStyle='#ffc93c';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.2;
    for(const [dx,dy,r] of [[0,-34,11],[-14,-52,6],[16,-48,7]]){
      ctx.beginPath();for(let n=0;n<10;n++){const q=n*.628-1.571,d=n%2?r*.45:r*(.6+.6*ease);ctx.lineTo(x+dx+Math.cos(q)*d,y+dy+Math.sin(q)*d)}ctx.closePath();ctx.fill();ctx.stroke();
    }
  }
  if(!both){ // winner's flag rises beside the landmark
    const up=clamp((t-600)/400),fx=x+62,base=y+26,top=base-58*up,wave=calm?0:Math.sin(performance.now()/160)*3;
    if(up){ctx.globalAlpha=1;ctx.strokeStyle='#2b1a10';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx,base);ctx.lineTo(fx,top);ctx.stroke();
      ctx.fillStyle=col[w];ctx.beginPath();ctx.moveTo(fx,top);ctx.quadraticCurveTo(fx+14,top+wave,fx+28,top+8);ctx.lineTo(fx,top+17);ctx.closePath();ctx.fill();ctx.stroke()}
  }
  ctx.restore();
}
