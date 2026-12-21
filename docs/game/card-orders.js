/* Share card: the orders. Attacks are arrows to a spot, defenses are a dashed ring round it. All gray marker. */
function cardOrders(g,M){
  battle.orders.forEach((o,n)=>{
    const ours=o.team===side,s=SPOTS[o.i],home=[360,ours?690:275];
    g.globalAlpha=ours?1:.45;
    if(o.k==='atk'){
      const path=(ours&&o.pts?[home,...o.pts,[s.x,s.y]]:[home,[s.x,s.y]]).map(M),[x,y]=path.at(-1),[u,v]=path.at(-2);
      cardLine(g,path,6,n);
      const a=Math.atan2(y-v,x-u);
      for(const d of[-.5,.5])cardLine(g,[[x,y],[x-40*Math.cos(a+d),y-40*Math.sin(a+d)]],6,n+2);
    }else{
      const [x,y]=M([s.x,s.y]);
      g.setLineDash([4,22]);
      cardLine(g,Array.from({length:25},(_,a)=>[x+Math.cos(a*.2618)*(78+n*6),y+Math.sin(a*.2618)*(78+n*6)]),10,n);
      g.setLineDash([]);
    }
  });
  g.globalAlpha=1;
}
