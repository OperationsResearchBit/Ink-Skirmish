/* System: presentation. Spot ownership plaques and labels. */
function nameTag(x,y,text,color,g){
  ctx.save();ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const W=(ctx.measureText(text).width+26)*(1.3-.3*g),H=28;
  x=labelX(x,W+8,0);
  ctx.setLineDash([]);ctx.fillStyle='#2b1e14';ctx.strokeStyle=color;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.roundRect(x-W/2,y-H/2,W,H,H/2);ctx.fill();ctx.stroke();
  // Ownership without relying on hue: red gets a second solid ring, blue a dashed one. Text stays cream.
  if(color==='#d92d20'){ctx.beginPath();ctx.roundRect(x-W/2-4,y-H/2-4,W+8,H+8,H/2+4);ctx.stroke()}
  if(color==='#2f5bea'){ctx.setLineDash([6,4]);ctx.beginPath();ctx.roundRect(x-W/2-4,y-H/2-4,W+8,H+8,H/2+4);ctx.stroke()}
  ctx.fillStyle='#fdfaf2';ctx.fillText(text,x,y+1);ctx.restore();
}
function spotLabel(spot,i,local,col){
  if(local<0){nameTag(spot.x,spot.y,spot.n,'#2b2b2b',1);return} // name stays readable over the front line
  const w=battle.took.findIndex(a=>a[i]),both=battle.took[0][i]&&battle.took[1][i];
  const label=both?'Contested':w<0?'Held':w===side?'Captured':'Lost';
  const c=both||w<0?'#2b2b2b':col[w];
  capture(spot,i,local,col,w,both);
  if(local>1400){ // once it has been read, the plaque shrinks to a marker pinned under the landmark
    const g=calm?1:Math.min(1,(local-1400)/300);
    nameTag(spot.x,spot.y,`${spot.n} · ${label}`,c,g);
    return;
  }
  ctx.fillStyle='#fbf8f1';const px=labelX(spot.x,132,0);inkBox(px-66,spot.y-22,132,44,18);
  if(both)swirl(spot,col,local);else{ctx.strokeStyle=c;ctx.lineWidth=3;ink(ringPts(spot.x,spot.y,74,29,24),true,i*13+3,4);ctx.stroke()}
  ctx.fillStyle=c;ctx.font='900 21px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,px,spot.y+1);
}
