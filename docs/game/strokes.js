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
/* Finger-paint texture for the Ink skin: pale skin-ridge streaks inside the line, a little broken so paper shows through.
   A dry, broken tail and a wet highlight along one edge; the arrow head stays solid so the direction stays clear. */
function ridges(line,widthAt){
  if(line.length<3)return;
  ctx.save();ctx.fillStyle=ctx.strokeStyle;ctx.strokeStyle='#fbf8f1';
  const alpha=ctx.globalAlpha;
  [-.28,0,.28].forEach((off,r)=>{
    for(let i=1;i<line.length;i++){
      const [x,y]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-y);if(!len)continue;
      const w=widthAt(i),nx=-(v-y)/len*off*w,ny=(u-x)/len*off*w;
      if(Skins.h(i*5+r*11)>.32)continue; // gaps
      ctx.globalAlpha=alpha*(.5-.25*i/line.length);ctx.lineWidth=Math.max(1,w*.11);
      ctx.beginPath();ctx.moveTo(x+nx,y+ny);ctx.lineTo(u+nx,v+ny);ctx.stroke();
    }
  });
  // wet sheen along one edge
  ctx.globalAlpha=alpha*.55;ctx.beginPath();
  for(let i=Math.ceil(line.length*.45);i<line.length-3;i++){
    const [x,y]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-y)||1,w=widthAt(i);
    ctx.lineWidth=Math.max(1,w*.14);ctx.moveTo(x+(v-y)/len*w*.36,y-(u-x)/len*w*.36);ctx.lineTo(u+(v-y)/len*w*.36,v-(u-x)/len*w*.36);
  }
  ctx.stroke();
  // dry-brush tail: loose bristle marks trailing off behind the start
  const [a,b]=line,d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/d,dy=(b[1]-a[1])/d,w=Math.max(8,widthAt(1)*2);
  ctx.strokeStyle=ctx.fillStyle;ctx.globalAlpha=alpha*.6;ctx.lineWidth=1.6;ctx.setLineDash([5,3]);
  for(let k=-2;k<=2;k++){const o=k*w/6,n=14+Math.abs(Skins.h(k*13+3))*28;ctx.beginPath();ctx.moveTo(a[0]-dy*o,a[1]+dx*o);ctx.lineTo(a[0]-dy*o-dx*n,a[1]+dx*o-dy*n);ctx.stroke()}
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
    if(sk===0)ridges(line,i=>taper?2+11*i/(line.length-1):t.k==='atk'?8:16);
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
