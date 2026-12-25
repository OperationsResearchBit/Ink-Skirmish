/* Woodland scenery: forests first, then cabins on their edges. Looks only: no movement, damage or rewards. */
(function(){
  const forests=[{x:90,y:520,radius:34},{x:630,y:470,radius:34},{x:265,y:300,radius:28},{x:465,y:295,radius:28},{x:170,y:660,radius:32}];
  const lake={x:575,y:610,rx:62,ry:34};
  const clear=(x,y)=>x>55&&x<665&&y>265&&y<725&&SPOTS.every(s=>Math.hypot(s.x-x,s.y-y)>75)&&((x-lake.x)/(lake.rx+20))**2+((y-lake.y)/(lake.ry+20))**2>1;
  const cabins=WoodlandMini.generateCabins(forests,7,clear);
  const tree=(x,y)=>{ctx.fillStyle='#4f6b45';ctx.strokeStyle='#2b3a26';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x+9,y+6);ctx.lineTo(x-9,y+6);ctx.closePath();ctx.fill();ctx.stroke()};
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
  // The pond is an ink swirl: the shore stays put while the ink turns inside it.
  function inkPond(t){
    const art=MAPART.swirl;ctx.save();ctx.translate(lake.x,lake.y);ctx.scale(1,lake.ry/lake.rx);
    ctx.beginPath();ctx.arc(0,0,lake.rx,0,7);ctx.fillStyle='#dfe8e6';ctx.fill();ctx.strokeStyle='#2b1e14';ctx.lineWidth=2;ctx.stroke();ctx.clip();
    if(art.complete&&art.naturalWidth){const r=lake.rx*.98;ctx.rotate(t*.35);ctx.drawImage(art,-r,-r,r*2,r*2)}
    ctx.restore();
  }
  const under=drawLand;
  drawLand=function(){
    ctx.save();
    ctx.globalAlpha*=.55;for(const s of SPOTS)WoodlandMini.drawTrail(ctx,[[360,690],[(360+s.x)/2+(s.x<360?-25:25),(690+s.y)/2],[s.x,s.y]]);
    ctx.restore();ctx.save();
    inkPond(calm?0:performance.now()/1000);
    for(const f of forests)for(const [dx,dy] of [[-16,-6],[2,-14],[18,-2],[-4,8],[13,13]])tree(f.x+dx,f.y+dy);
    for(const c of cabins)WoodlandMini.drawCabin(ctx,c.x,c.y);
    const now=calm?0:performance.now()/1000;
    CitadelHearth.citadel(ctx,360,665,now);
    for(const s of SPOTS)CodexContrast.halo(ctx,s.x,s.y,48,.7);
    CitadelHearth.embers(ctx,now);
    ctx.restore();under();
  };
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
