/* System: presentation. Cosmetic woodland board overlay. */
(function(){
const forests=WOOD_FORESTS,lake=WOOD_LAKE,cabins=WOOD_CABINS;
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
})();
