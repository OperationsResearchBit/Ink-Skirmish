/* System: Presentation. Share card: the orders. Attacks are arrows to a spot, defenses are a dashed ring round it. Gray marker, except your own order in an equipped line skin. */
function cardOrders(g,M){
  [...battle.orders].sort((a,b)=>isMyOrder(a)-isMyOrder(b)).forEach((o,n)=>{ // yours last, on top
    const ours=o.team===side,s=SPOTS[o.i],home=[360,ours?690:275];
    g.globalAlpha=ours?1:.45;g.strokeStyle='#3a3a3a'; // else the lines take the spot-name outline colour
    if(o.k==='atk'){
      const path=(ours&&o.pts?[home,...o.pts,[s.x,s.y]]:[home,[s.x,s.y]]).map(M),[x,y]=path.at(-1),[u,v]=path.at(-2);
      cardPath(g,o,path,6,n);
      const a=Math.atan2(y-v,x-u);
      for(const d of[-.5,.5])cardLine(g,[[x,y],[x-40*Math.cos(a+d),y-40*Math.sin(a+d)]],6,n+2);
    }else{
      const [x,y]=M([s.x,s.y]);
      g.setLineDash([4,22]);
      if(!ours){ // thin light edge keeps their ring readable over a capture blot
        g.globalAlpha=.85;g.strokeStyle='#fbf8f1';cardLine(g,ringPts(x,y,78+n*6,78+n*6),16,n);
        g.globalAlpha=.45;g.strokeStyle='#3a3a3a';
      }
      cardPath(g,o,ringPts(x,y,78+n*6,78+n*6),10,n);
      g.setLineDash([]);
    }
  });
  g.globalAlpha=1;
}
