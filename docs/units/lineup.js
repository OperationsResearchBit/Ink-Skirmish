/* Home screen: meet your painters. */
function homeLineup(){
  const job=['Medic','Field cook','Quartermaster','Runner','Radio op'];
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  const open=armyOpen();ctx.fillStyle='#2b2b2b';ctx.font="26px 'Permanent Marker',cursive";ctx.fillText(open?'Tap to build your army':`Army unlocks after ${ARMY_GAMES} matches: ${gamesPlayed()} of ${ARMY_GAMES} played`,360,412);
  CAST.forEach((p,i)=>{
    const x=88+i*136;
    const lk=!owns(squad[i].f);ctx.save();ctx.globalAlpha=open&&!lk?1:.4;ctx.translate(x,502);ctx.scale(2.3,2.3);ctx.fillStyle='#cbb48d';ctx.beginPath();ctx.roundRect(-27,-27,54,68,6);ctx.fill();ctx.clip();bust(ctx,squad[i].f,ACCENTS[squad[i].a],myTier());ctx.restore();
    ctx.fillStyle='#2b2b2b';ctx.font="22px 'Permanent Marker',cursive";ctx.fillText(squad[i].n,x,614);
    ctx.font='900 14px Nunito,sans-serif';ctx.fillText(!open?'🔒':lk?`🔒 ${cost(squad[i].f)[0]} coins`:job[squad[i].f],x,636);
  });
  ctx.restore();
}
