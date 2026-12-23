function drawBattle(){
  if(!battle)return;
  const t=performance.now()-battle.start,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkTrails(t,step);inkDrips(t,step);inkBleed(t,step);inkBlots(t,step,col);inkArrows(t,step,col);
  const rank=myTier();
  const seen={},total={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{ // one tidy rank per side per spot: yours below, theirs above
    const spot=SPOTS[o.i],ours=o.team===side,g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const atk=o.k==='atk',m=behave(o,t,step),[x,y]=atk?along(pathOf(o),m.f):[spot.x,spot.y];
    const lane=ours?77:-27,gap=Math.min(38,170/total[g]);
    const ux=x+(j-(total[g]-1)/2)*gap*(atk?m.f:Math.min(1,t/step))+m.dx,uy=y+lane*(atk?m.f:1)+m.dy;
    ctx.save();ctx.translate(ux,uy);ctx.rotate(m.tilt);ctx.scale(1.08,1.08*m.squat);
    runner(0,0,o.k,col[o.team],ours?rank:1,ours?unitFor(o.k):UNITS[0],n*13+(calm||!m.moving?0:t/160|0));
    ctx.restore();
    if(m.say&&(ours||j===0))bubble(ux+14,uy-64,m.say); // one enemy bubble per group keeps the map readable
  });
  SPOTS.forEach((spot,i)=>{
    spotBars(spot,i,t-step*(i+1),col);spotLabel(spot,i,t-step*(i+1),col);
  });
  if(state==='done')drawNext();
  ctx.restore();
}
/* How a dot carries out its order. It runs at open ground, creeps up on a defended spot, then reacts to the result. */
function behave(o,t,step){
  const m={f:1,dx:0,dy:0,tilt:0,squat:1,say:'',moving:false},atk=o.k==='atk';
  const foes=battle.orders.filter(e=>e.team!==o.team&&e.i===o.i&&e.k===(atk?'def':'atk')&&e.stop===undefined).length;
  const clamp=v=>Math.max(0,Math.min(1,v)),known=Math.max(step*(o.i+1),step*2);
  if(atk){
    const end=o.stop??1,a=clamp((t-step*.2)/step);
    if(foes&&o.stop===undefined){ // cautious: advance, stop and peek, then dash
      const dash=clamp((t-step*1.5)/(step*.35));m.f=.68*a+.32*dash;
      if(a>=1&&!dash){m.say='?';m.squat=.86;m.dx=Math.sin(t/130)*4}
      m.moving=(a>0&&a<1)||(dash>0&&dash<1);
    }else{m.f=Math.min(a,end);m.moving=a>0&&m.f<end;if(o.stop!==undefined&&a>=end){m.say='!';m.tilt=-.22;m.squat=.9}}
  }else if(foes&&t<known){m.squat=t>step?.9:1;m.say=t>step&&t<step*1.6?'!':''}
  if(calm){m.f=o.stop??1;m.moving=false;m.dx=0}
  if(t<known||o.stop!==undefined)return m;
  const won=atk?battle.took[o.team][o.i]:!battle.took[1-o.team][o.i]&&foes>0,lost=atk?!won:battle.took[1-o.team][o.i];
  m.say='';m.squat=1;m.dx=0;
  if(won){m.say='★';if(!calm&&t<known+1500)m.dy=-Math.abs(Math.sin((t-known)/150))*10}
  else if(lost){m.say='…';m.squat=.84;m.tilt=.14}
  return m;
}
function bubble(x,y,txt){
  ctx.save();ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=Math.max(20,ctx.measureText(txt).width+14);
  ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,20,10);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.fillText(txt,x,y+1);ctx.restore();
}
