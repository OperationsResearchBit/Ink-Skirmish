function drawStrokes(){
  if(state==='home'||state==='lobby')return;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  ctx.lineCap=ctx.lineJoin='round';
  for(const t of [...Object.values(allies),...strokes]){
    ctx.globalAlpha=state!=='plan'?.1:strokes.includes(t)?1:.4;
    ctx.strokeStyle=t.k==='atk'?'#d92d20':'#2f5bea';ctx.lineWidth=t.k==='atk'?8:16;ctx.setLineDash(t.k==='atk'?[]:[4,22]);
    const sk=strokes.includes(t)?Banner.skin():t.skin|0,taper=state==='plan'&&t.k==='atk'&&sk===0&&t.length>2;
    if(taper){ // Ink skin: thin tail, heavy tip, solid head
      for(let i=1;i<t.length;i++){ctx.lineWidth=2+11*i/(t.length-1);ctx.beginPath();ctx.moveTo(...t[i-1]);ctx.lineTo(...t[i]);ctx.stroke()}
    }else Skins.line(ctx,t,sk,t.k==='atk'?8:16);
    if(t.k==='atk'&&t.length>2){
      const [x,y]=t.at(-1),[u,v]=t[Math.max(0,t.length-6)],a=Math.atan2(y-v,x-u);
      const p=d=>[x-30*Math.cos(a+d),y-30*Math.sin(a+d)];
      if(taper){ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(x+8*Math.cos(a),y+8*Math.sin(a));ctx.lineTo(...p(-.5));ctx.lineTo(...p(.5));ctx.fill()}
      else for(const d of[-.55,.55])Skins.line(ctx,[[x,y],p(d)],sk,8);
    }
  }
  drawLand();
  if(state==='plan'){drawFog();drawPreview()}
  ctx.restore();
  drawScribe();drawMarch();drawBattle();
}
