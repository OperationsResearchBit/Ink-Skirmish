/* Home screen: meet your painters. */
function homeLineup(){
  const job=['Medic','Field cook','Quartermaster','Runner','Radio op'];
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#2b2b2b';ctx.font="26px 'Permanent Marker',cursive";ctx.fillText('Tap to build your army',360,412);
  CAST.forEach((p,i)=>{
    const x=88+i*136;
    ctx.save();ctx.translate(x,502);ctx.scale(2.3,2.3);ctx.fillStyle='#cbb48d';ctx.beginPath();ctx.roundRect(-27,-27,54,68,6);ctx.fill();ctx.clip();bust(ctx,squad[i].f,ACCENTS[squad[i].a],myTier());ctx.restore();
    ctx.fillStyle='#2b2b2b';ctx.font="22px 'Permanent Marker',cursive";ctx.fillText(squad[i].n,x,614);
    ctx.font='900 14px Nunito,sans-serif';ctx.fillText(job[squad[i].f],x,636);
  });
  ctx.restore();
}
