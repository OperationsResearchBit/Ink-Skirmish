/* System: presentation. Woodland cabin pulls, march fog and guard glow. */
(function(){
const forests=WOOD_FORESTS,cabins=WOOD_CABINS;
window.cabinPull=(x,y)=>{
    for(const c of cabins){const d=Math.hypot(c.x-x,c.y-y);if(c.xp&&d<110){const k=(1-d/110)*.6;return[x+(c.x-x)*k,y+(c.y-y)*k]}}
    return[x,y];
  };
  // Attack stage only: called while dots march. Buffer is world size, offset to the board.
  window.marchFog=()=>{
    const f=marchF(),mine=battleMarch.orders.filter(o=>o.k==='atk').map(o=>along(pathOf(o),f));
    ctx.save();ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();ctx.translate(30,245);
    TeamInkFog.render(ctx,{width:660,height:500,enemyTeam:side?'red':'blue',timeSec:calm?0:performance.now()/1000,
      friendlyUnits:[{x:330,y:445,sightRadius:200},...mine.map(([x,y])=>({x:x-30,y:y-245}))],
      trees:forests.map(t=>({x:t.x-30,y:t.y-245,r:t.radius*.7})),
      heardContacts:(battleMarch.heard||[]).map(h=>({heardX:h.from[0]+(h.to[0]-h.from[0])*f-30,heardY:h.from[1]+(h.to[1]-h.from[1])*f-245}))});
    ctx.restore();
  };
  window.glowLine=o=>{
    if(!o.pts)return;
    const own=o.team===side,p=own?o.pts:o.pts.map(([x,y])=>[x,2*SPOTS[o.i].y-y]);
    ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.shadowColor=own?'#ffd75e':'#ff5a4a';ctx.shadowBlur=22;
    ctx.strokeStyle='#fff3b0';ctx.lineWidth=5;ctx.beginPath();p.forEach((q,n)=>n?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();ctx.restore();
  };
})();
