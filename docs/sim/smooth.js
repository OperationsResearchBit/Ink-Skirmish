/* System: Gameplay (sim only). Removes finger wobble, pins sharp turns, and measures the walk. No drawing code. */
(()=>{
  const TOL=2,SPAN=10,SHARP=50,h=SIM.h;
  const corner=(p,i)=>{let a=i,b=i,x=0,y=0;while(a>0&&x<SPAN)x+=h(p[a],p[--a]);while(b<p.length-1&&y<SPAN)y+=h(p[b],p[++b]);
    const t=Math.atan2(p[b][1]-p[i][1],p[b][0]-p[i][0])-Math.atan2(p[i][1]-p[a][1],p[i][0]-p[a][0]);
    return Math.abs(Math.atan2(Math.sin(t),Math.cos(t)))*180/Math.PI>=SHARP};
  // Ends and corners stay exact. Every other point moves at most TOL units from where you drew it.
  SIM.smooth=raw=>{
    const pin=raw.map((q,i)=>i===0||i===raw.length-1||corner(raw,i));let p=raw.map(q=>[q[0],q[1]]);
    for(let n=0;n<8;n++)p=p.map((q,i)=>{
      if(pin[i])return q;
      const m=[0,1].map(k=>(p[i-1][k]+2*q[k]+p[i+1][k])/4),d=h(m,raw[i]);
      return d>TOL?[0,1].map(k=>raw[i][k]+(m[k]-raw[i][k])*TOL/d):m});
    return p;
  };
  // Largest gap, both ways, between your stroke and the walk after the dot reached its start.
  const fill=p=>p.flatMap((b,i)=>{if(!i)return[b];const a=p[i-1],n=Math.ceil(h(a,b)/3)||1;return Array.from({length:n},(_,j)=>[0,1].map(k=>a[k]+(b[k]-a[k])*(j+1)/n))});
  SIM.gap=(raw,walk)=>Math.max(...fill(raw).map(q=>SIM.offset(q,walk)),...fill(walk).map(q=>SIM.offset(q,raw)));
})();
