let pen=null,ghost=null;
view.onpointerdown=e=>{
  const p=pick(e);
  if(battleMarch&&!battleMarch.tap&&inside(p,30,245,660,500)){ // one tap: nearer your attacker sprints, nearer your guard braces
    const mine=['atk','def'].map(ownMarch).filter(Boolean);
    const far=o=>{const [x,y]=o.k==='atk'?along(pathOf(o),marchF()):[SPOTS[o.i].x,SPOTS[o.i].y];return Math.hypot(x-p[0],y-p[1])};
    const o=mine.sort((a,b)=>far(a)-far(b))[0];
    if(o){battleMarch.tap=o.k;tx({t:'tap',k:o.k});Sound.tap()}
    return;
  }
  if(state==='home'&&inside(p,100,702,520,112)){Sound.tap();play()}
  else if(state==='home'&&inside(p,35,390,315,108)){Sound.tap();campMenu()}
  else if(state==='home'&&inside(p,370,390,315,108)){Sound.tap();lessons()}
  else if(state==='home'&&inside(p,35,578,315,108)){Sound.tap();goMode()}
  else if(state==='home'&&inside(p,370,578,315,108)){Sound.tap();if(armyOpen())armyBuilder();else if(typeof Banner==='object')Banner.say(`Play ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to unlock your army.`)}
  else if(state==='done'&&inside(p,150,825,420,60)){Sound.tap();play()}
  else if(state==='done'&&inside(p,150,895,205,50)){Sound.tap();cardShare()}
  else if(state==='done'&&inside(p,365,895,205,50)){Sound.tap();state='home';battle=null;strokes=[];allies={};render()}
  else if(state==='plan'){
    if(inside(p,40,826,200,66)){Sound.tap();tool='atk';render()}
    else if(inside(p,480,826,200,66)){Sound.tap();tool='def';render()}
    else if(inside(p,260,820,200,78)){Sound.tap();if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})}
    else if(!pen&&inside(p,30,245,660,500)&&strokes.some(t=>t.k===tool)){InkStrokeFeedback.note(strokes.length<2?`${tool==='atk'?'Attack':'Defend'} is locked. Tap ${tool==='atk'?'Defend':'Attack'}.`:'Both orders are locked. Tap Ready.')}
    else if(!pen&&inside(p,30,245,660,500)){const prev=strokes.find(t=>t.k===tool);strokes=strokes.filter(t=>t.k!==tool);pen=[p];pen.k=tool;pen.id=e.pointerId;pen.prev=prev;ghost=prev?{t:prev}:null;navigator.vibrate?.(8);pen.t0=performance.now();pen.w=[11];pen.ts=e.timeStamp;strokes.push(pen);Sound.inkStart();view.setPointerCapture(e.pointerId);Live.begin(pen)}
  }
  else if(state==='lobby')Mode.lobbyTap(p);
};
