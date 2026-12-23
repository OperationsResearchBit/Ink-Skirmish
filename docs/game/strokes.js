/* A finished stroke is shown as one smooth curve. The order sent to the server still uses the raw points. */
function cleanStroke(t){
  if(t===pen||t.length<3)return t;
  const a=t[0],m=t[t.length>>1];let e=t.at(-1);
  const bend=end=>[0,1].map(n=>1.5*m[n]-(a[n]+end[n])/4);
  const spot=t.k==='atk'&&spotFor(t);
  if(spot&&!spot.far){const o=SPOTS[spot.i],c=bend([o.x,o.y]),d=Math.hypot(c[0]-o.x,c[1]-o.y)||1;e=[o.x+(c[0]-o.x)/d*55,o.y+(c[1]-o.y)/d*40]}
  const c=bend(e);
  return Array.from({length:31},(_,i)=>{const u=i/30,v=1-u;return [0,1].map(n=>v*v*a[n]+2*v*u*c[n]+u*u*e[n])});
}
function allyNames(){
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.font='400 18px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=7;ctx.strokeStyle='#fbf8f1';ctx.fillStyle='#16224a';
  SPOTS.forEach((o,i)=>team.filter(t=>t.i===i).forEach((t,j)=>{const s=t.name+(t.k==='atk'?' attacks':' holds'),y=o.y+77+j*22;ctx.strokeText(s,o.x,y);ctx.fillText(s,o.x,y)}));
  ctx.restore();
}
function drawStrokes(){
  if(state==='home'||state==='lobby')return;
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  ctx.lineCap=ctx.lineJoin='round';
  for(const t of [...Object.values(allies),...strokes]){
    ctx.globalAlpha=state!=='plan'?.1:strokes.includes(t)?1:.4;
    ctx.strokeStyle=t.k==='atk'?'#d92d20':'#2f5bea';ctx.lineWidth=t.k==='atk'?8:16;ctx.setLineDash(t.k==='atk'?[]:[4,22]);
    const line=cleanStroke(t),sk=strokes.includes(t)?Banner.skin():t.skin|0,taper=state==='plan'&&t.k==='atk'&&sk===0&&t.length>2;
    if(taper){ // Ink skin: thin tail, heavy tip, solid head
      for(let i=1;i<line.length;i++){ctx.lineWidth=2+11*i/(line.length-1);ctx.beginPath();ctx.moveTo(...line[i-1]);ctx.lineTo(...line[i]);ctx.stroke()}
    }else Skins.line(ctx,line,sk,t.k==='atk'?8:16);
    if(t.k==='atk'&&line.length>2){
      const [x,y]=line.at(-1),[u,v]=line[Math.max(0,line.length-6)],a=Math.atan2(y-v,x-u);
      const p=d=>[x-30*Math.cos(a+d),y-30*Math.sin(a+d)];
      if(taper){ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(x+8*Math.cos(a),y+8*Math.sin(a));ctx.lineTo(...p(-.5));ctx.lineTo(...p(.5));ctx.fill()}
      else for(const d of[-.55,.55])Skins.line(ctx,[[x,y],p(d)],sk,8);
    }
  }
  drawLand();
  if(state==='plan')allyNames();
  if(state==='plan'){drawFog();drawPreview()}
  ctx.restore();
  drawScribe();drawMarch();drawBattle();
}
