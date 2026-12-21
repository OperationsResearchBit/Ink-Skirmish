let pen=null;
view.onpointerdown=e=>{
  const p=pick(e);
  if(state==='home'&&inside(p,100,660,520,116)){Sound.tap();play()}
  else if(state==='home'&&inside(p,20,792,210,50)){Sound.tap();goMode()}
  else if(state==='home'&&inside(p,255,792,210,50)){Sound.tap();campMenu()}
  else if(state==='home'&&inside(p,490,792,210,50)){Sound.tap();lessons()}
  else if(state==='home'&&inside(p,20,390,680,258)){Sound.tap();if(armyOpen())armyBuilder();else if(typeof Banner==='object')Banner.say(`Play ${armyLeft()} more ${armyLeft()>1?'matches':'match'} to build your army.`)}
  else if(state==='done'&&inside(p,150,825,420,60)){Sound.tap();play()}
  else if(state==='done'&&inside(p,150,895,420,50)){Sound.tap();cardShare()}
  else if(state==='plan'){
    if(inside(p,40,820,200,58)){Sound.tap();tool='atk';render()}
    else if(inside(p,260,820,200,58)){Sound.tap();tool='def';render()}
    else if(inside(p,480,820,200,58)){Sound.tap();if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})}
    else if(inside(p,30,245,660,500)){strokes=strokes.filter(t=>t.k!==tool);pen=[p];pen.k=tool;strokes.push(pen);Sound.inkStart();view.setPointerCapture(e.pointerId);refresh()}
  }
  else if(state==='lobby')Mode.lobbyTap(p);
};
