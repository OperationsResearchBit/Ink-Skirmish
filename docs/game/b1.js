/* System: presentation. End-of-battle victory splash and score. */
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
