function signature(name,c,seed){
  const [bit,move]=(SIG[name]||'spark rise').split(' '),t=calm?0:performance.now()/1000,p=new Path2D(BIT[bit]);
  ctx.save();
  // colour wash bleeding into the paper
  ctx.fillStyle=c;ctx.globalAlpha=.2;
  for(const [x,y,r] of [[-9,-30,20],[10,-20,21],[0,-40,17],[0,-10,18]]){ctx.beginPath();ctx.arc(x+jit(seed+r,4),y,r,0,7);ctx.fill()}
  ctx.globalAlpha=1;ctx.lineWidth=1;ctx.strokeStyle='#2b1a10';
  for(let i=0;i<7;i++){
    const u=(t*.6+i/7)%1,a=i*.898+t,side=i%2?1:-1;
    let x,y,turn=0,size=1.15;
    if(move==='rise'){x=side*(17+i*2)+Math.sin(u*6+i)*3;y=-2-u*54;size=1.4-u*.6}
    else if(move==='fall'){x=-30+i*10;y=-58+u*56}
    else if(move==='orbit'){x=Math.cos(a)*29;y=-26+Math.sin(a)*24;turn=a}
    else if(move==='ring'){const g=i*.898;x=Math.cos(g)*30;y=-27+Math.sin(g)*28;turn=g+1.571;size=1.05+Math.sin(t*4+i)*.25}
    else if(move==='burst'){const g=i*.898,r=23+u*13;x=Math.cos(g)*r;y=-27+Math.sin(g)*r;turn=g+1.571;size=1.35-u*.5}
    else{x=-17-u*22;y=-44+i*6.5;size=1.3-u*.5}
    ctx.save();ctx.translate(x,y);ctx.rotate(turn);ctx.scale(size,size);ctx.fill(p,'evenodd');ctx.stroke(p);ctx.restore();
  }
  ctx.restore();
}
