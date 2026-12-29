/* System: presentation. Draw commander ability signatures. */
/* Commander abilities have their own shapes: Rally is a pointed gold sunburst, Ink Splash is wavy dark ripples. */
function commandMark(x,y,cmd,t,step){
  const live=t<step*1.6,g=calm?.5:(t/1100)%1,rally=cmd==='rally';
  ctx.save();ctx.setLineDash([]);ctx.lineJoin=ctx.lineCap='round';
  if(live&&rally){
    ctx.translate(x,y);ctx.rotate(calm?0:t/900);ctx.fillStyle='#e0ac2b';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.5;
    for(let i=0;i<12;i++){const a=i*Math.PI/6,r=62+g*30+(i%2)*14;ctx.beginPath();ctx.moveTo(Math.cos(a-.11)*34,Math.sin(a-.11)*34);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);ctx.lineTo(Math.cos(a+.11)*34,Math.sin(a+.11)*34);ctx.closePath();ctx.fill();ctx.stroke()}
  }else if(live){
    ctx.strokeStyle='#3b2a6b';
    for(let n=0;n<3;n++){const q=(g+n/3)%1;ctx.globalAlpha=1-q;ctx.lineWidth=7-q*4;ctx.beginPath();
      for(let i=0;i<=48;i++){const a=i/48*6.283,r=30+q*70+Math.sin(a*9)*5;ctx[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.stroke()}
  }
  ctx.restore();ctx.save(); // name tag stays, so the ability can still be read afterwards
  const label=rally?'★ RALLY':'≋ INK SPLASH';ctx.font="14px 'Permanent Marker',cursive";ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(label).width+16;ctx.globalAlpha=live?1:.75;ctx.setLineDash([]);
  ctx.fillStyle=rally?'#e0ac2b':'#3b2a6b';ctx.fillRect(x-w/2,y+27,w,20);
  ctx.fillStyle=rally?'#2b1a10':'#fbf8f1';ctx.fillText(label,x,y+37);ctx.restore();
}
