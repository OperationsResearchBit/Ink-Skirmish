/* System: Presentation. Draws your own order on the Battle Report in your equipped line skin.
   Hook: in docs/game/card-orders.js, set g.strokeStyle to #3a3a3a per order, then draw the attack
   path and the defence ring with cardPath(g,o,path,width,seed). */
function isMyOrder(o){
  if(o.team!==side||!o.pts)return false;
  return strokes.some(t=>{
    if(t.k!==o.k)return false;
    const p=sentPts(t).map(clampPt);
    return p.length===o.pts.length&&p.every((q,i)=>Math.hypot(q[0]-o.pts[i][0],q[1]-o.pts[i][1])<2);
  });
}
function cardPath(g,o,path,w,seed){
  const skin=window.Banner&&Banner.skin?Banner.skin():0;
  if(!skin||!isMyOrder(o))return cardLine(g,path,w,seed);
  const q=path.slice(0,1); // short steps give the texture something to follow
  path.slice(1).forEach((b,i)=>{
    const a=path[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/18));
    for(let k=1;k<=n;k++)q.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);
  });
  g.save();g.strokeStyle=['#d92d20','#2f5bea'][o.team];g.globalAlpha=1;g.lineWidth=w*2;
  if(o.k==='def'){ // texture each dash on its own so the ring can never close up
    g.setLineDash([]);
    for(let i=0;i<q.length-1;i+=4)Skins.line(g,q.slice(i,i+3),skin,w*2);
  }else Skins.line(g,q,skin,w*2);
  g.restore();
  g.strokeStyle=['#d92d20','#2f5bea'][o.team]; // the caller's arrowhead matches
}
