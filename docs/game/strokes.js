function allyNames(){
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.font='400 18px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=7;ctx.strokeStyle='#fbf8f1';ctx.fillStyle='#16224a';
  SPOTS.forEach((o,i)=>{ // one short line per spot, however many teammates are there
    const n=k=>team.filter(t=>t.i===i&&t.k===k).length,s=[n('atk')&&n('atk')+' attack',n('def')&&n('def')+' hold'].filter(Boolean).join(' · ');
    if(s){ctx.strokeText(s,o.x,o.y+77);ctx.fillText(s,o.x,o.y+77)}
  });
  ctx.restore();
}
/* Finger-paint texture for the Ink skin: pale skin-ridge streaks inside the line, a little broken so paper shows through.
   A dry, broken tail and a wet highlight along one edge; the arrow head stays solid so the direction stays clear. */
function ridges(ctx,line,widthAt){
  if(line.length<3)return;
  ctx.save();ctx.fillStyle=ctx.strokeStyle;ctx.strokeStyle='#fbf8f1';
  const alpha=ctx.globalAlpha;
  [-.28,0,.28].forEach((off,r)=>{
    for(let i=1;i<line.length;i++){
      const [x,y]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-y);if(!len)continue;
      const w=widthAt(i),nx=-(v-y)/len*off*w,ny=(u-x)/len*off*w;
      const dry=Math.max(0,Math.min(1,(8-w)/3)); // thin means fast
      if(Skins.h(i*5+r*11)>.32+dry*.4)continue; // gaps
      ctx.globalAlpha=alpha*(.35+dry*.4);ctx.lineWidth=Math.max(1,w*.11);
      ctx.beginPath();ctx.moveTo(x+nx,y+ny);ctx.lineTo(u+nx,v+ny);ctx.stroke();
    }
  });
  // wet sheen along one edge
  ctx.globalAlpha=alpha*.55;ctx.beginPath();
  for(let i=2;i<line.length-3;i++){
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
  if(state==='plan'&&ghost){ // the arrow you just replaced, fading away
    const a=.35*(1-(ghost.at?performance.now()-ghost.at:0)/2000);
    if(a>0){ctx.globalAlpha=a;paintStroke(ctx,ghost.t,Banner.skin())}else ghost=null;
  }
  for(const t of [...Object.values(allies),...strokes]){
    if(Live.has(t))continue; // still wet: the live layer has it
    if(state==='plan'){ctx.globalAlpha=1;CodexContrast.under(ctx,t)}
    ctx.globalAlpha=state!=='plan'?.1:strokes.includes(t)?1:.4;
    paintStroke(ctx,t,strokes.includes(t)?Banner.skin():t.skin|0);
  }
  drawLand();
  if(state==='plan')SquadLinks.plan(ctx,[360,690],SPOTS,team.filter(t=>t.k==='atk'&&!allies[t.name+'atk']),[...Object.values(allies),...strokes].filter(t=>t.k==='atk'&&t.length>1));
  if(state==='plan'){drawFog();allyNames();drawPreview()} // counts sit above the fog so they stay readable
  ctx.restore();
  drawScribe();drawMarch();drawBattle();
}
