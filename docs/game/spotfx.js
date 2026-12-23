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
  if(both)swirl(spot,col,local);else{ctx.strokeStyle=c;ctx.lineWidth=3;ink(ringPts(spot.x,spot.y,74,29,24),true,i*13+3,4);ctx.stroke()}
  ctx.fillStyle=c;ctx.font='900 21px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,spot.x,spot.y+1);
}
/* Contested spot: red and blue ink chase each other round the ring. */
function swirl(spot,col,local){
  const turn=calm?0:local/600;ctx.save();ctx.lineCap='round';
  [0,1].forEach(k=>{ // two washes of ink circling inside the ring
    ctx.fillStyle=col[k];
    for(let i=0;i<4;i++){const q=turn+k*Math.PI+i*.55;ctx.globalAlpha=.2;ctx.beginPath();ctx.ellipse(spot.x+Math.cos(q)*34,spot.y+Math.sin(q)*11,36-i*4,19-i*2,q,0,7);ctx.fill()}
  });
  ctx.globalAlpha=1;
  [0,1].forEach(k=>{
    const a=turn+k*Math.PI;ctx.strokeStyle=ctx.fillStyle=col[k];
    for(let i=0;i<14;i++){ctx.lineWidth=1+i*.55;ctx.beginPath();ctx.ellipse(spot.x,spot.y,78,34,0,a+i*.21,a+(i+1)*.21);ctx.stroke()}
    const hx=spot.x+Math.cos(a+2.95)*78,hy=spot.y+Math.sin(a+2.95)*34;
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(hx+Math.cos(i*2.4+k)*(7+i*2),hy+Math.sin(i*2.4+k)*(5+i),4-i*.4,0,7);ctx.fill()}
  });
  ctx.restore();
}
