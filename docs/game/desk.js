/* The desk look: brass rod, parchment scroll, braided borders and buttons, drawn in sheet coordinates around the battle paper. */
function panel(x,y,w,h,r,fill,edge,lw=2){ctx.fillStyle=fill;ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke()}
const shade=(x,y,w,h,...stops)=>{const g=ctx.createLinearGradient(x,y,x+w,y+h);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g};
const PARCH=()=>shade(0,0,720,0,'#d9c49a','#f4e8cb','#f7edd3','#f4e8cb','#d9c49a');
function braid(x,y0,y1){
  ctx.fillStyle='#4f6690';ctx.fillRect(x,y0,16,y1-y0);
  ctx.strokeStyle='#e6d3a3';ctx.lineWidth=2.4;
  for(const p of [0,Math.PI]){ctx.beginPath();for(let y=y0;y<=y1;y+=3)ctx.lineTo(x+8+5*Math.sin(y/7+p),y);ctx.stroke()}
}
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
/* Special dressing for pills, buttons and the scout note. Returns true when it has drawn the element. */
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
