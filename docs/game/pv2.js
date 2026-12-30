/* System: presentation. Orders. */
function drawPreview(){
    const pulse=calm?0:6*Math.sin(performance.now()/180),A=strokeSpot('atk'),D=strokeSpot('def');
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
