/* System: Presentation. trails drawing, part 11 of 12. */
function fxOver(o,x,y,t,step){
  const known=step*(o.i+1),age=calm?2000:t-known;ctx.save();ctx.lineCap='round';
  if(o.boost&&o.k==='def'){ // brace: a brushed shield arc facing the enemy
    const a=o.team===side?-Math.PI/2:Math.PI/2;
    for(const [w,c] of [[9,'#2b1a10'],[5,`rgb(${FX_C[o.team]})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,30,a-1,a+1);ctx.stroke()}
  }
  const fell=o.k==='atk'?o.stop!==undefined:battle.took[1-o.team][o.i]&&!o.cmd;
  if(fell&&age>0){ // the loss: a grey blot, a dropped quill, and a little ghost drifting up
    ctx.fillStyle='rgba(43,26,16,.28)';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(x+Math.cos(i*2.4)*14,y+16+Math.sin(i*2.4)*5,7-i%3*2,0,7);ctx.fill()}
    ctx.strokeStyle='#2b1a10';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+12,y+22);ctx.lineTo(x+30,y+8);ctx.moveTo(x+22,y+15);ctx.lineTo(x+30,y+17);ctx.stroke();
    const up=Math.min(1,age/1800),gy=y-24-up*36,gx=x+Math.sin(up*7)*5;
    ctx.globalAlpha=.85-up*.4;ctx.fillStyle='#fbf8f1';ctx.lineWidth=2;ctx.beginPath();ctx.arc(gx,gy,10,Math.PI,0);
    ctx.lineTo(gx+10,gy+13);ctx.lineTo(gx+5,gy+8);ctx.lineTo(gx,gy+13);ctx.lineTo(gx-5,gy+8);ctx.lineTo(gx-10,gy+13);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#2b1a10';for(const e of[-4,4]){ctx.beginPath();ctx.arc(gx+e,gy,1.8,0,7);ctx.fill()}
  }
  ctx.restore();
}
