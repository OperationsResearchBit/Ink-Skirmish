/* System: presentation. Decorative buttons and pill skinning. */
function skinBox(e,x,y,w,h){
  const has=c=>e.classList.contains(c);
  if(has('hide'))return true;
  const text=(s,tx,ty,size,col,font='Georgia,serif')=>{ctx.fillStyle=col;ctx.font=`bold ${size}px ${font}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,tx,ty,w-16)};
  ctx.save();ctx.setLineDash([]);
  if(has('coin')){
    panel(x,y,w,h,h/2,'#f6e7bd','#b08935',5);
    for(const [dx,dy] of [[34,4],[42,-4]]){ctx.fillStyle='#e0ac3c';ctx.strokeStyle='#6b4d1b';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x+dx,y+h/2+dy,13,9,-.3,0,7);ctx.fill();ctx.stroke()}
    text(`${wallet.coins} coins`,x+w/2+22,y+h/2+1,24,'#2b1a10');
  }else if(has('lvl')){
    panel(x,y,w,h,22,'#fbf4e0','#b08935',4);
    text(`Level ${1+Math.floor(wallet.xp/100)}, ${wallet.xp%100}/100 XP`,x+w/2,y+18,19,'#2b1a10');
    panel(x+22,y+31,w-44,9,4,'#d8ccae','#5a4a30',1);ctx.fillStyle='#2b1a10';ctx.fillRect(x+23,y+32,(w-46)*(wallet.xp%100)/100,7);
    text(`Painter: ${ladderText()}`,x+w/2,y+53,12,'#4a3a22');
  }else if(has('note')){panel(x+20,y,w-40,h,4,'#f8efd6','#8a6c43');ctx.restore();return false}
  else if(has('wax')){
    const tone=has('atk')?['#b3342b','#f5ddd3']:has('def')?['#2c5c94','#dce7f2']:['#8a6a22','#ecd086'],on=has('on');
    panel(x,y-4,w,h+8,(h+8)/2,'#efe0ba','#8a6c43',2);
    panel(x+6,y+2,w-12,h-4,(h-4)/2,on?tone[0]:tone[1],tone[0],4);
    const lines=e.textContent.split('\n'),col=on?'#fff8e6':has('ready')||has('gold')?'#2b1a10':tone[0];
    lines.forEach((s,i)=>text(s,x+w/2,y+h/2+(i-(lines.length-1)/2)*20+1,i?14:has('gold')?20:25,col));
  }else{ctx.restore();return false}
  ctx.restore();
  return true;
}
