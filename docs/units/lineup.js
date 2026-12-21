/* Home screen: meet your painters. */
function homeLineup(){
  const job=['Night nurse','Line cook','Crossing guard','Courier','New dad'];
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#2b2b2b';ctx.font="26px 'Permanent Marker',cursive";ctx.fillText('Meet your painters',360,412);
  CAST.forEach((p,i)=>{
    const x=88+i*136;
    ctx.save();ctx.translate(x,590);ctx.scale(3,3);person(ctx,i,'#d92d20',i%2?'def':'atk',myTier());ctx.restore();
    ctx.fillStyle='#2b2b2b';ctx.font="22px 'Permanent Marker',cursive";ctx.fillText(p.n,x,614);
    ctx.font='900 14px Nunito,sans-serif';ctx.fillText(job[i],x,636);
  });
  ctx.restore();
}
