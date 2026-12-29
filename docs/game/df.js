/* System: presentation. Desk scroll frame and brass hardware. */
function deskFrame(){
  const menu=state==='home'||state==='lobby'; // menus sit straight on the parchment
  ctx.save();ctx.setLineDash([]);ctx.globalAlpha=1;
  ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=24;ctx.shadowOffsetY=10;
  panel(-6,92,732,872,6,PARCH(),'#8a6c43');
  ctx.shadowColor='transparent';
  if(!menu){ctx.fillStyle='#fbf8f1';ctx.fillRect(8,240,704,508);
  ctx.strokeStyle='#8a6c43';ctx.lineWidth=2;ctx.strokeRect(8,240,704,508);
  braid(10,242,746);braid(694,242,746);}
  braid(2,750,960);braid(702,750,960);
  panel(-16,748,752,8,3,PARCH(),'#8a6c43'); // fold above the orders
  // scroll head with its point
  ctx.fillStyle=PARCH();ctx.strokeStyle='#8a6c43';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(-14,90);ctx.lineTo(734,90);ctx.lineTo(726,232);ctx.quadraticCurveTo(360,246,-6,232);ctx.closePath();ctx.fill();ctx.stroke();
  // brass rod, knobs and hanging rings
  const brass=shade(0,76,0,16,'#7d5c22','#f1d488','#b08935','#6b4d1b');
  panel(-28,78,776,12,6,brass,'#4a3512',1.5);
  for(const x of [-28,748]){ctx.fillStyle=brass;ctx.beginPath();ctx.arc(x,84,11,0,7);ctx.fill();ctx.stroke()}
  for(const x of [30,690]){ctx.strokeStyle='#b08935';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,94,9,15,0,0,7);ctx.stroke()}
  ctx.restore();
}
