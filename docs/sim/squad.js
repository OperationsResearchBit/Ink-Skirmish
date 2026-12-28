/* System: Gameplay (sim only). Six dots share one order. No drawing code.
   Side-by-side rank, spaced by the main map's rule min(38,170/n) from game/battle.js. */
const SQUAD=(()=>{
  const N=6,GAP=Math.min(38,170/N),TIGHT=20,TURN=2.4; // TIGHT: closest spacing in a turn. TURN: radians a second
  const turn=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  const spots=q=>Array.from({length:N},(_,i)=>{const o=(i-(N-1)/2)*q.gap;return[q.x-Math.sin(q.h)*o,q.y+Math.cos(q.h)*o]});
  function make(s){const q={x:s.p[0],y:s.p[1],h:-Math.PI/2,gap:GAP};q.dots=spots(q);q.prev=q.dots;q.trails=q.dots.map(d=>[d]);return q}
  // the point 30 units further along the order, so the rank starts wheeling before a corner
  function ahead(s){let p=s.p,left=30;for(let i=s.i;i<s.route.length&&left>0;i++){const b=s.route[i],L=SIM.h(p,b);if(L>=left)return[0,1].map(k=>p[k]+(b[k]-p[k])*left/L);left-=L;p=b}return p}
  function step(s,q){
    q.prev=q.dots;s.pace=1;
    let err=0;
    if(s.state==='moving'){
      const a=ahead(s);if(SIM.h(a,s.p)>4)err=turn(Math.atan2(a[1]-s.p[1],a[0]-s.p[0]),q.h);
      s.pace=Math.max(.15,Math.cos(Math.min(1.5,Math.abs(err)))); // slow down to wheel
    }
    SIM.step(s);
    q.h+=Math.max(-TURN*SIM.DT,Math.min(TURN*SIM.DT,err));
    const want=GAP-(GAP-TIGHT)*Math.min(1,Math.abs(err));q.gap+=Math.max(-.5,Math.min(.5,want-q.gap));
    [q.x,q.y]=s.p;q.dots=SQUAD.fit(s,q,spots(q));
    if(s.state==='moving')q.dots.forEach((d,i)=>{const t=q.trails[i];t.push(d);if(t.length>240)t.shift()});
  }
  return{make,step,GAP};
})();
