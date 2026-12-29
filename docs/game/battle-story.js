/* System: presentation. Narrate the three objective resolutions. */
function drawStory(t,step,col){
  const n=Math.floor(t/step)-1,done=state==='done'||n>=SPOTS.length;
  let head,lines;
  if(done){
    const score=k=>battle.took[k].filter(Boolean).length,a=score(side),b=score(1-side);
    head=a>b?'You win the field':a<b?'They win the field':'Even fight';
    lines=[[`${NAME(side)} took ${a}`,col[side]],[`${NAME(1-side)} took ${b}`,col[1-side]]];
  }else if(n<0){head='Arrows drawn, squads moving';lines=[['Watch Ridge, then Bridge, then Village.','#2b2b2b']]}
  else{
    head=`${n+1} of 3: ${SPOTS[n].n}`;lines=[side,1-side].map(k=>[sentence(n,k),col[k]]);
    const g=calm?1:Math.min(1,(t-step*(n+1))/600);
    spotlight(SPOTS[n].x,SPOTS[n].y,g);
  }
  SPOTS.forEach((s,i)=>{const w=battle.took.findIndex(a=>a[i]);if(w>=0)InkBurst.draw(s.x,s.y,t-step*(i+1),col[w],{seed:i*200+1})});
  camShake(t,step);
  ctx.save();ctx.fillStyle='#fbf8f1';inkBox(100,604,520,done?78:60,10);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2b2b2b';ctx.font="19px 'Permanent Marker',cursive";ctx.fillText(head,360,621);
  ctx.font='900 15px Nunito,sans-serif';
  if(!done&&n>=0){ // one summary line per objective, each side in its colour
    const gap=22,w=lines.map(([s])=>ctx.measureText(s).width),total=w[0]+w[1]+gap,k=Math.min(1,500/total);
    ctx.translate(360,644);ctx.scale(k,1);ctx.textAlign='left';let x=-total/2;
    lines.forEach(([s,c],i)=>{ctx.fillStyle=c;ctx.fillText(s,x,0);x+=w[i]+gap});
  }else lines.forEach(([s,c],i)=>{ctx.fillStyle=c;ctx.fillText(s,360,644+i*20)});
  ctx.restore();
}
