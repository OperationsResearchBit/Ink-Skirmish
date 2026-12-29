/* System: presentation. Burst effects follow confirmed captures only. */
(function(){
// Bursts come only from the server's confirmed result (battle.took), as each spot resolves.
  const fronts=drawFronts,seen=new WeakMap();
  drawFronts=function(t,step){
    fronts(t,step);if(calm)return;
    const made=seen.get(battle)||[];seen.set(battle,made);
    SPOTS.forEach((s,i)=>{
      const team=[0,1].find(n=>battle.took[n][i]);
      if(team===undefined||t<step*(i+1))return;
      made[i]=made[i]||WoodlandMini.makeBurst(s.x,s.y,['#d92d20','#2f5bea'][team],i+1,t/1000);
      WoodlandMini.drawBurst(ctx,made[i],t/1000);
    });
  };
})();
