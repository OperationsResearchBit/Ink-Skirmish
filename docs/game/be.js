/* System: presentation. Draw a veteran or wounded squad badge. */
function drawBattleBadge(o,atk,ux,uy,m){
if(o.vet||o.hurt){ // the badge sits beside the path, never on it
    let nx=-1,ny=0;
    if(atk){const path=pathOf(o),[px,py]=along(path,Math.max(0,m.f-.08)),[qx,qy]=along(path,Math.min(1,m.f+.02)),d=Math.hypot(qx-px,qy-py)||1;nx=-(qy-py)/d;ny=(qx-px)/d;if(nx>0){nx=-nx;ny=-ny}}
    const bx=ux+nx*38,by=uy+ny*38;
    ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();ctx.stroke();
    squadMark(bx,by+1,o.vet,o.hurt);
  }
}
/* System: presentation. Draw brief speech and impact cues for squad events. */
function drawBattleSpeech(o,n,ours,j,atk,ux,uy,m,t,step,col){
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
}
