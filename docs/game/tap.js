let pen=null;
view.onpointerdown=e=>{
  const p=pick(e);
  if(state==='home'&&inside(p,100,660,520,116)){Sound.tap();play()}
  else if(state==='home'&&inside(p,35,402,315,108)){Sound.tap();campMenu()}
  else if(state==='home'&&inside(p,370,402,315,108)){Sound.tap();lessons()}
  else if(state==='home'&&inside(p,35,530,315,108)){Sound.tap();goMode()}
  else if(state==='home'&&inside(p,370,530,315,108)){Sound.tap();if(armyOpen())armyBuilder();else if(typeof Banner==='object')Banner.say(`Play ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to unlock your army.`)}
  else if(state==='done'&&inside(p,150,825,420,60)){Sound.tap();play()}
  else if(state==='done'&&inside(p,150,895,205,50)){Sound.tap();cardShare()}
  else if(state==='done'&&inside(p,365,895,205,50)){Sound.tap();state='home';battle=null;strokes=[];allies={};render()}
  else if(state==='plan'){
    if(inside(p,40,820,200,58)){Sound.tap();tool='atk';render()}
    else if(inside(p,260,820,200,58)){Sound.tap();tool='def';render()}
    else if(inside(p,480,820,200,58)){Sound.tap();if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})}
    else if(inside(p,30,245,660,500)){strokes=strokes.filter(t=>t.k!==tool);pen=[p];pen.k=tool;pen.t0=performance.now();strokes.push(pen);Sound.inkStart();view.setPointerCapture(e.pointerId);refresh()}
  }
  else if(state==='lobby')Mode.lobbyTap(p);
};
