/* System: Presentation. battle drawing, part 1 of 7. */
function drawBattle(){
  if(!battle)return;
  battle.said??={};
  const t=battle.clock||0,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkTrails(t,step);inkDrips(t,step);inkBlots(t,step,col);inkArrows(t,step,col);drawFronts(t,step);
  const surge=k=>{const a=battle.orders.filter(o=>o.team===k&&o.k==='atk');return a.length?a.reduce((n,o)=>n+behave(o,t,step).f,0)/a.length:0}; // the tide follows each side's attackers
  fxTide([0,1].map(k=>Math.min(240,35+140*surge(k)+(battle.orders.some(o=>o.team===k&&o.boost)?45:0)+(t>step*4?30*battle.took[k].filter(Boolean).length:0))));
  const rank=myTier();
  const seen={},total={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.at={};
  let you;
  const tied=[];
  battle.orders.forEach((o,n)=>{
    const g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const found=drawBattleOrder(o,n,t,step,col,rank,j,total[g],tied);
    if(found)you=found;
  });
  for(const o of battle.orders)if(o.k==='atk'&&o.stop!==undefined&&t>=step*(o.i+1)){ // drawn at the point of contact
    const path=pathOf(o),[x,y]=along(path,o.stop),[u,v]=along(path,Math.max(0,o.stop-.03));
    InkGuardReadability.draw(ctx,x,y,Math.atan2(y-v,x-u)+Math.PI/2,t-step*(o.i+1),calm);
  }
  SquadLinks.draw(ctx,tied,calm?0:performance.now()/1000);
  for(const o of battle.orders)if(o.knot&&o.team===side)SquadLinks.knot(ctx,o.knot);
  if(you)youTag(...you); // drawn after every token so nothing covers it
  SPOTS.forEach((spot,i)=>{
    spotLabel(spot,i,t-step*(i+1),col);
  });
  drawStory(t,step,col);
  drawEnd(col);
  if(state==='done')drawNext();
  ctx.restore();
}
