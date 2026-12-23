/* One quiet line of numbers per spot, then the result written over the spot's name. */
function spotBars(spot,i,local,col){
  const cnt=(k,tm)=>battle.orders.filter(o=>o.k===k&&o.team===tm&&o.i===i&&o.stop===undefined).length;
  ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  [side,1-side].forEach((tm,row)=>{ // enemy attack on your line is read under your row
    ctx.fillStyle=col[tm];
    ctx.fillText(`${tm?'Red':'Blue'} attack ${cnt('atk',1-tm)} · ${tm?'Blue':'Red'} hold ${cnt('def',tm)}`,spot.x,row?spot.y-86:spot.y+90);
  });
}
function spotLabel(spot,i,local,col){
  if(local<0)return;
  const w=battle.took.findIndex(a=>a[i]),both=battle.took[0][i]&&battle.took[1][i];
  const label=both?'Contested':w<0?'Held':w===side?'Captured':'Lost';
  const c=both||w<0?'#2b2b2b':col[w];
  ctx.fillStyle='#fbf8f1';inkBox(spot.x-66,spot.y-22,132,44,18);
  ctx.strokeStyle=c;ctx.lineWidth=3;ink(ringPts(spot.x,spot.y,74,29,24),true,i*13+3,4);ctx.stroke();
  ctx.fillStyle=c;ctx.font='900 21px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,spot.x,spot.y+1);
}
