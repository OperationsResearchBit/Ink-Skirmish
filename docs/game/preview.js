function drawPreview(){
    const pulse=6*Math.sin(performance.now()/180),A=strokeSpot('atk'),D=strokeSpot('def');
    if(tutOn){
      if(!(A&&A.i===2)){ctx.strokeStyle='#d92d20';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[2].x,SPOTS[2].y,58+pulse,0,7);ctx.stroke()}
      if(!(D&&D.i===1)){ctx.strokeStyle='#2f5bea';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[1].x,SPOTS[1].y,58+pulse,0,7);ctx.stroke()}
      ctx.setLineDash([]);
    }
    drawScouts();
    for(const [k,s] of [['atk',A],['def',D]])if(s){
      const c=k==='atk'?'#d92d20':'#2f5bea',o=SPOTS[s.i];
      ctx.globalAlpha=1;ctx.setLineDash([]);ctx.strokeStyle=c;ctx.lineWidth=5;ink(ringPts(o.x,o.y,44,44,24),true,s.i+5,3);ctx.stroke();
      if(pen?.k!==k)dot(s.pt[0],s.pt[1],k==='def'?9:6,c);
      const txt=(k==='atk'?'Attacking: ':armyOpen()&&cmdPick()?CMDS.find(c=>c[0]===cmdPick())[1]+': ':'Holding: ')+o.n+', '+SIDES[(q=>strokes.find(t=>t.k===k).style==='loop'?2-q:q)(sideOf(k,s.i,sentPts(strokes.find(t=>t.k===k)).map(clampPt)))]+({charge:' · Charge',sneak:' · Sneak',loop:' · Loop'}[strokes.find(t=>t.k===k).style]||'')+(s.far?' (off target)':''),w=ctx.measureText(txt).width;
      ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      const bw=ctx.measureText(txt).width+16,by=o.y+(k==='atk'?-86:-62);
      ctx.fillStyle='#fbf8f1';ctx.fillRect(o.x-bw/2,by-12,bw,24);ctx.fillStyle=c;ctx.fillText(txt,o.x,by);const q=mySquad&&mySquad[k];if(q)squadMark(o.x+bw/2+12,by,q.r>=2&&!q.hurt,q.hurt,q.r);splat(o.x,by+12,c,s.i*7+(k==='atk'?1:2));
    }
}
/* While you plan, your dots answer the order: the attacker creeps out along your arrow and back, the defender takes post. */
function drawScouts(){
  const now=performance.now(),red=side?'#2f5bea':'#d92d20';
  for(const t of strokes){
    const spot=spotFor(t);if(!spot||t===pen)continue;
    const atk=t.k==='atk',c=calm?1:now%3200/3200;
    let x,y,say,moving=false,squat=1;
    if(atk){
      const go=Math.min(1,c/.4),back=Math.max(0,(c-.75)/.25);
      [x,y]=along(smooth([[360,690],...cleanStroke(t)]),.4*go*(1-back));moving=c<.4||c>.75;
      say=c<.4?'On my way':c<.75?`Eyes on ${SPOTS[spot.i].n}…`:'Ready!';if(!moving)squat=.88;
    }else{[x,y]=spot.pt;say=c<.5?'Holding!':'';squat=c<.5?.92:1}
    ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.translate(x,y+20);ctx.scale(.85,.85*squat);
    runner(0,0,t.k,red,myTier(),unitFor(t.k),moving?now/160|0:7);ctx.restore();
    if(say)bubble(x,atk?y+34:y-44,say);
  }
}
