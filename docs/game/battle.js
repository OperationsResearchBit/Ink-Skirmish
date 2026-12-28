/* System: Presentation. battle drawing, part 1 of 7. */
function drawBattle(){
  if(!battle)return;
  battle.said??={};
  const t=battle.clock||0,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkTrails(t,step);inkDrips(t,step);inkBlots(t,step,col);inkArrows(t,step,col);drawFronts(t,step);
  const surge=k=>{const a=battle.orders.filter(o=>o.team===k&&o.k==='atk');return a.length?a.reduce((n,o)=>n+behave(o,t,step).f,0)/a.length:0}; // the tide follows each side's attackers
  fxTide([0,1].map(k=>Math.min(240,35+140*surge(k)+(battle.orders.some(o=>o.team===k&&o.boost)?45:0)+(t>step*4?30*battle.took[k].filter(Boolean).length:0))));
  const rank=myTier();
  const seen={},total={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.at={};
  let you;
  const tied=[];
  battle.orders.forEach((o,n)=>{ // one tidy rank per side per spot: yours below, theirs above
    const spot=SPOTS[o.i],ours=o.team===side,g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const atk=o.k==='atk',m=behave(o,t,step),[x,y]=atk?along(pathOf(o),m.f):[spot.x,spot.y];
    const lane=ours?77:-27,gap=Math.min(38,170/total[g]);
    const fp=atk?FileFold(f=>along(pathOf(o),f),m.f,j,total[g],gap*m.f):[x+(j-(total[g]-1)/2)*gap*Math.min(1,t/step),y];
    const ux=fp[0]+m.dx+SquadLinks.apart(battle.orders,o),uy=fp[1]+lane*(atk?m.f:1)+m.dy;
    fxUnder(o,ux,uy,t,step);
    if(atk)tied.push({link:o.link,team:o.team,x:ux,y:uy});
    if(m.hit!==undefined)impact(ux,uy-28,m.hit,col[1-o.team]);
    if(m.fell!==undefined)inkFall(ux,uy,m.fell,n,col[1-o.team]);
    CodexContrast.halo(ctx,ux,uy-12,44);
    if(ours&&rank>=2)CitadelHearth.gold(ctx,ux,uy-22,o.team,calm?0:performance.now()/1000);
    ctx.save();ctx.translate(ux,uy);ctx.rotate(m.tilt);ctx.scale(1.25,1.25*m.squat);
    CREST=false;
    runner(0,0,o.k,col[o.team],ours?rank:1,ours?unitFor(o.k):UNITS[0],n*13+(calm||!m.moving?0:t/160|0),o.vet,0);
    CREST=false;
    ctx.restore();
    if(isMine(o)){battle.at[o.k]=[ux,uy];if(battle.sel===o.k){selectRing(ux,uy-26);you=[ux,uy,o.k]}}
    fxOver(o,ux,uy,t,step);
    if(o.cmd==='rally'||o.cmd==='splash')commandMark(ux,uy,o.cmd,t,step);
    if(o.cmd==='guard')glowLine(o);
    if(o.vet||o.hurt){ // the badge sits beside the path, never on it
      let nx=-1,ny=0;
      if(atk){const path=pathOf(o),[px,py]=along(path,Math.max(0,m.f-.08)),[qx,qy]=along(path,Math.min(1,m.f+.02)),d=Math.hypot(qx-px,qy-py)||1;nx=-(qy-py)/d;ny=(qx-px)/d;if(nx>0){nx=-nx;ny=-ny}}
      const bx=ux+nx*38,by=uy+ny*38;
      ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();ctx.stroke();
      squadMark(bx,by+1,o.vet,o.hurt);
    }
    // Speech only for events: a sprint or brace you called, a squad being stopped, and each result. Each shows once, briefly.
    const broke=atk&&o.stop===undefined&&t>=step*(o.i+1)&&!!battle.took[o.team][o.i]; // fires as the objective result lands
    const event=broke?'Through!':o.zapped&&t<step?'Wounded!':o.boost&&t<step?(atk?'Sprint!':'Brace!'):{'!':`Guard ${SIDES[o.side??1]}!`,'Halt!':'Halt!','Go on!':'Go on!','Fall back!':'Fall back!'}[m.say];
    if(event&&(ours||j===0)){const key=n+event;if(battle.said[key]===undefined){battle.said[key]=t;if(broke){Sound.through?.();if(isMine(o))navigator.vibrate?.([30,40,30])}
      if(m.say==='!'){Sound.halt?.();if(isMine(o))navigator.vibrate?.(40)}} // one event: sound, touch, ink and words together
      const age=t-battle.said[key];
      if(m.say==='!'&&age<500)inkHit(ux,uy-26,age,col[1-o.team]);
      if(broke&&age<500)inkBurst(ux,uy-26,age,col[o.team]);
      if(broke)InkUIDeclutter.chevron(ctx,ux,uy-26,age/600,calm);
      else if(age<1800)bubble(ux+14,uy-64,event)}
  });
  for(const o of battle.orders)if(o.k==='atk'&&o.stop!==undefined&&t>=step*(o.i+1)){ // drawn at the point of contact
    const path=pathOf(o),[x,y]=along(path,o.stop),[u,v]=along(path,Math.max(0,o.stop-.03));
    InkGuardReadability.draw(ctx,x,y,Math.atan2(y-v,x-u)+Math.PI/2,t-step*(o.i+1),calm);
  }
  SquadLinks.draw(ctx,tied,calm?0:performance.now()/1000);
  for(const o of battle.orders)if(o.knot&&o.team===side)SquadLinks.knot(ctx,o.knot);
  if(you)youTag(...you); // drawn after every token so nothing covers it
  SPOTS.forEach((spot,i)=>{
    spotLabel(spot,i,t-step*(i+1),col);
  });
  drawStory(t,step,col);
  drawEnd(col);
  if(state==='done')drawNext();
  ctx.restore();
}
