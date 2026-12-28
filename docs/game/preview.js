/* Upright phones read the two orders in a strip under the battlefield, so labels don't cover the map. */
const tallScreen=matchMedia('(orientation:portrait)');
function orderStrip(lines){
  let e=$('ostrip');
  if(!e){e=document.createElement('div');e.id='ostrip';e.setAttribute('aria-live','polite');
    e.style.cssText='position:fixed;left:8px;right:8px;bottom:calc(128px + env(safe-area-inset-bottom,0px));z-index:4;max-width:420px;margin:auto;padding:6px 8px;border:2px solid #b08935;border-radius:12px;background:#fbf8f1;font:900 15px/1.4 Nunito,sans-serif;text-align:center;pointer-events:none';
    document.body.append(e)}
  e.hidden=!lines.length;
  const key=lines.join();
  if(e.dataset.key!==key){ // redrawn every few frames
    e.dataset.key=key;
    e.replaceChildren(...lines.map(([txt,c])=>{const d=document.createElement('div');d.textContent=txt;d.style.color=c;return d}));
  }
  if(!lines.length)return;
  // Short screens: the strip would reach HQ (sheet y 690, plus its label), so it goes under the top bar.
  e.style.top='auto';e.style.bottom='calc(128px + env(safe-area-inset-bottom,0px))';
  const b=view.getBoundingClientRect(),y=pick({clientX:b.left+b.width/2,clientY:e.getBoundingClientRect().top})?.[1];
  if(y<740){e.style.bottom='auto';e.style.top=$('htop').getBoundingClientRect().bottom+4+'px'}
}
function drawPreview(){
    const pulse=6*Math.sin(performance.now()/180),A=strokeSpot('atk'),D=strokeSpot('def');
    if(tutOn){
      if(!(A&&A.i===2)){ctx.strokeStyle='#d92d20';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[2].x,SPOTS[2].y,58+pulse,0,7);ctx.stroke()}
      if(!(D&&D.i===1)){ctx.strokeStyle='#2f5bea';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[1].x,SPOTS[1].y,58+pulse,0,7);ctx.stroke()}
      ctx.setLineDash([]);
      if(!pen&&!A)exampleStroke([360,690],[SPOTS[2].x,SPOTS[2].y],'#d92d20',true);
      else if(!pen&&!D)exampleStroke([SPOTS[1].x-75,SPOTS[1].y+8],[SPOTS[1].x+75,SPOTS[1].y+8],'#2f5bea',false);
    }
    drawScouts();
    const lines=[];
    for(const [k,s] of [['atk',A],['def',D]])if(s){
      const c=k==='atk'?'#d92d20':'#2f5bea',o=SPOTS[s.i];
      ctx.globalAlpha=1;ctx.setLineDash([]);ctx.strokeStyle=c;ctx.lineWidth=5;ink(ringPts(o.x,o.y,44,44,24),true,s.i+5,3);ctx.stroke();
      if(pen?.k!==k)dot(s.pt[0],s.pt[1],k==='def'?9:6,c);
      const txt=(k==='atk'?'Attacking: ':armyOpen()&&cmdPick()?CMDS.find(c=>c[0]===cmdPick())[1]+': ':'Holding: ')+o.n+', '+SIDES[(q=>strokes.find(t=>t.k===k).style==='loop'?2-q:q)(sideOf(k,s.i,sentPts(strokes.find(t=>t.k===k)).map(clampPt)))]+({charge:' · Charge',sneak:' · Sneak',loop:' · Loop'}[strokes.find(t=>t.k===k).style]||'')+(s.far?' (off target)':''),w=ctx.measureText(txt).width;
      const q=mySquad&&mySquad[k],mark=(x,y)=>q&&squadMark(x,y,q.r>=2&&!q.hurt,q.hurt,q.r);
      if(tallScreen.matches){lines.push([txt,c]);mark(o.x+(k==='atk'?60:-60),o.y);continue}
      ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      const bw=ctx.measureText(txt).width+16,by=o.y+(k==='atk'?-86:-62);
      const lx=labelX(o.x,bw);ctx.fillStyle='#fbf8f1';ctx.fillRect(lx-bw/2,by-12,bw,24);ctx.fillStyle=c;ctx.fillText(txt,lx,by);mark(lx+bw/2+12,by);splat(o.x,by+12,c,s.i*7+(k==='atk'?1:2));
    }
    orderStrip(lines);
}
/* While you plan, your dots answer the order: the attacker creeps out along your arrow and back, the defender takes post. */
function drawScouts(){
  const now=performance.now(),red=side?'#2f5bea':'#d92d20';
  for(const t of strokes){
    const spot=spotFor(t);if(!spot||t===pen)continue;
    const atk=t.k==='atk',c=calm?1:now%3200/3200;
    let x,y,moving=false,squat=1;
    if(atk){
      const go=Math.min(1,c/.4),back=Math.max(0,(c-.75)/.25);
      [x,y]=along(smooth([[360,690],...cleanStroke(t)]),.4*go*(1-back));moving=c<.4||c>.75;
      if(!moving)squat=.88;
    }else{[x,y]=spot.pt;squat=c<.5?.92:1}
    ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.translate(x,y+20);ctx.scale(.85,.85*squat);
    CREST=t.k!==tool;
    runner(0,0,t.k,red,myTier(),unitFor(t.k),moving?now/160|0:7);CREST=false;ctx.restore();
    if(t.k===tool)selectRing(x,y+4); // the squad your next stroke will order
  }
}
// Keep an order label, and the squad mark after it, inside what the screen actually shows
function labelX(x,w,mark=26){
  const box=view.getBoundingClientRect(),at=cx=>pick({clientX:cx,clientY:box.top+box.height/2})?.[0];
  const l=at(Math.max(4,box.left+1))??30,r=at(Math.min(innerWidth-4,box.right-1))??690;
  const pad=12*(r-l)/innerWidth; // 12px clear of the screen edge
  return Math.max(l+pad+w/2,Math.min(x,r-pad-w/2-mark));
}
// The lesson's example drag: a fingertip draws the missing order, pauses, then repeats. Still under reduced motion.
function exampleStroke(a,b,color,arrow){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,f=still?1:Math.min(1,performance.now()%2200/1500);
  const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
  ctx.save();ctx.globalAlpha=.75;ctx.strokeStyle=ctx.fillStyle=color;ctx.lineCap='round';ctx.lineWidth=7;ctx.setLineDash([2,14]);
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);
  if(arrow&&f===1){const g=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.beginPath();for(const d of [-.5,.5]){ctx.moveTo(x,y);ctx.lineTo(x-26*Math.cos(g+d),y-26*Math.sin(g+d))}ctx.stroke()}
  if(!still){ctx.fillStyle='#fdfaf2';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,17,0,7);ctx.fill();ctx.stroke()}
  ctx.restore();
}
