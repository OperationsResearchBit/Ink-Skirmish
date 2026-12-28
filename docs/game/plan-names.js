/* System: UI. While orders are drawn, objective names use the battle name plate, above the fog. Looks only. */
(()=>{
  const counts=allyNames;
  allyNames=function(){
    ctx.save();ctx.setLineDash([]);ctx.globalAlpha=.75;ctx.strokeStyle='#d4af37';ctx.lineWidth=2;
    for(const s of SPOTS){ctx.beginPath();ctx.arc(s.x,s.y,48,0,7);ctx.stroke()} // neutral gilt ring: no owner yet
    ctx.restore();
    for(const s of SPOTS)nameTag(s.x,s.y,s.n,'#d4af37',1);
    counts();
  };
})();
