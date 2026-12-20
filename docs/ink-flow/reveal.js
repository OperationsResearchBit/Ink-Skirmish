/* Reveal: as each spot's result is shown, the ink is pushed outward from it. The result page gets one swirl on arrival.
   Called every frame from frame.js. Coloured blots are drawn by game/blots.js. */
FLOW.splash=(x,y,k=1)=>{
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])FLOW.splat(x,y,x+a*.07,y+b*.07,a*.4*k,b*.4*k,.05);
};
FLOW.watch=()=>{
  const F=FLOW;if(calm)return;
  if(state!=='done')F.swirled=false;else if(!F.swirled){F.swirled=true;F.kick()}
  if(!battle||(state!=='radio'&&state!=='done'))return;
  if(F.bt!==battle.start){F.bt=battle.start;F.fired=[]}
  const t=performance.now()-battle.start;
  SPOTS.forEach((s,i)=>{
    const at=battle.step*(i+1);
    if(F.fired[i]||t<at)return;F.fired[i]=1;
    if(t<at+600)F.splash((s.x+Banner.X)/Banner.W,(s.y+Banner.Y)/Banner.H,battle.took[0][i]||battle.took[1][i]?1:.4);
  });
};
