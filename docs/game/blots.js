/* Duels: dots at a contested spot fight it out, then the winner plants a flag. After the last one, the winning wave. */
function inkBlots(t,step,col){
  SPOTS.forEach((s,i)=>{
    const at=battle.orders.filter(o=>o.i===i),known=step*(i+1),from=known-step*.55;
    const fight=[0,1].some(k=>at.some(o=>o.team===k&&o.k==='atk')&&at.some(o=>o.team!==k));
    ctx.save();ctx.lineCap=ctx.lineJoin='round';
    if(fight&&!calm&&t>from&&t<known){ // both colours drop in and bloom, like a capture
      const beat=(t-from)/900,p=beat%1,fly=Math.min(1,p/.35),g=Math.max(0,(p-.35)/.65);
      for(const k of [0,1]){
        const d=k===side?-1:1,cx=s.x+d*26,y=s.y-30;
        if(fly<1){ctx.fillStyle=col[k];for(let n=0;n<5;n++){const q=Math.max(0,fly-n*.07);ctx.globalAlpha=.9-n*.15;ctx.beginPath();ctx.arc(cx+d*90*(1-q),y-60*Math.sin(q*3.14),9-n*1.4,0,7);ctx.fill()}ctx.globalAlpha=1}
        else inkBloom(cx,y,col[k],g,32,.45*(1-g),Math.floor(beat)+i+k);
      }
    }
    if(t>=known)[0,1].filter(k=>battle.took[k][i]).forEach((k,n)=>{ // flag of the side that broke through
      const x=s.x+(n?-48:48),y=s.y+18,up=calm?1:Math.min(1,(t-known)/350),w=calm?0:Math.sin(t/160+k)*5;
      ctx.strokeStyle='#2b1a10';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-62*up);ctx.stroke();
      ctx.fillStyle=col[k];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-62*up);ctx.quadraticCurveTo(x+18,y-66*up+w,x+36,y-52*up);ctx.lineTo(x,y-38*up);ctx.closePath();ctx.fill();ctx.stroke();
    });
    ctx.restore();
  });
}
/* End scene: the winner's wave sweeps the map, then your points count up. */
function drawEnd(col){
  if(state!=='done'||!gain)return;
  gain.at??=performance.now();
  const age=calm?9999:performance.now()-gain.at,n=k=>battle.took[k].filter(Boolean).length,a=n(0),b=n(1),w=a===b?-1:a>b?0:1;
  const g=Math.min(1,age/1400),now=calm?0:performance.now()/1000;
  ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  // organic paint bleed: each side soaks out from the spots it took, the winner from its HQ too
  const blot=(x,y,r,c,seed)=>{
    const m=MAPART[c===col[0]?'splat-red':'splat-blue'];if(!m.complete||!m.naturalWidth||r<1)return;
    ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.75;
    for(const [turn,size] of [[seed*1.3,1],[seed*1.3+2.6,.8]]){
      ctx.rotate(turn);const w=r*2.7*size,h=w*m.naturalHeight/m.naturalWidth;ctx.drawImage(m,-w/2,-h/2,w,h);ctx.rotate(-turn);
    }
    ctx.restore();
  };
  const ease=1-(1-g)**3;
  for(const k of [0,1]){
    SPOTS.forEach((s,i)=>{if(battle.took[k][i])blot(s.x,s.y,(w===k?150:105)*ease,col[k],i*4+k)});
    if(w===k)blot(360,k===side?700:290,130*ease,col[k],17);
  }
  ctx.globalAlpha=Math.max(0,Math.min(1,(age-900)/400));
  ctx.fillStyle='#fbf8f1';inkBox(120,370,480,220,18);
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=w<0?'#2b1a10':col[w];ctx.font="38px 'Permanent Marker',cursive";ctx.fillText(w<0?'THE LINES HOLD':(w?'BLUE':'RED')+' WAVE WINS',360,415);
  ctx.fillStyle='#2b1a10';ctx.font="22px 'Permanent Marker',cursive";ctx.fillText(`Red ${a}  ·  Blue ${b}`,360,455);
  const count=v=>Math.round((v||0)*Math.max(0,Math.min(1,(age-1200)/900)));
  ctx.font='900 30px Nunito,sans-serif';ctx.fillText(`+${count(gain.c)} coins    +${count(gain.x)} painter XP`,360,510);
  ctx.font='900 17px Nunito,sans-serif';ctx.fillText(gain.bonus?`Daily first win: +${gain.bonus} more coins`:'Painter progress',360,550);
  if(gain.line){ctx.fillStyle='#16224a';ctx.fillText(gain.line,360,575,460)}
  ctx.restore();
}
