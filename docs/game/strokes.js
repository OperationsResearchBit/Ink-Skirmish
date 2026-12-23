function drawStrokes(){
  if(state==='home'||state==='lobby')return;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  ctx.lineCap=ctx.lineJoin='round';
  for(const t of [...Object.values(allies),...strokes]){
    ctx.globalAlpha=state!=='plan'?.1:strokes.includes(t)?1:.4;
    ctx.strokeStyle=t.k==='atk'?'#d92d20':'#2f5bea';ctx.lineWidth=t.k==='atk'?8:16;ctx.setLineDash(t.k==='atk'?[]:[4,22]);
    const sk=strokes.includes(t)?Banner.skin():t.skin|0;Skins.line(ctx,t,sk,t.k==='atk'?8:16);
    if(t.k==='atk'&&t.length>2){
      const [x,y]=t.at(-1),[u,v]=t[Math.max(0,t.length-6)],a=Math.atan2(y-v,x-u);
      for(const d of[-.55,.55])Skins.line(ctx,[[x,y],[x-28*Math.cos(a+d),y-28*Math.sin(a+d)]],sk,8);
    }
  }
  if(state==='plan'){ // faint enemy paths, so a defense line can be drawn across one
    ctx.save();ctx.globalAlpha=.3;ctx.strokeStyle='#2b2b2b';ctx.lineWidth=3;ctx.setLineDash([2,12]);
    SPOTS.forEach((s,i)=>{ctx.beginPath();march(i).forEach((q,j)=>j?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke()});ctx.restore();drawPreview()}
  ctx.restore();
  drawScribe();drawBattle();
}
