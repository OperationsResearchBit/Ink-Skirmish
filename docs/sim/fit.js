/* System: Gameplay (sim only). Keeps the squad clear of rocks and map edges. No drawing code.
   A rank that will not fit drops into single file on the path the middle already walked. */
(()=>{
  const R=9,SP=24,SPEED=210,X=[39,681],Y=[234,716],h=SIM.h;
  const clear=(p,blocks)=>p[0]>=X[0]&&p[0]<=X[1]&&p[1]>=Y[0]&&p[1]<=Y[1]&&blocks.every(b=>h(p,b)>=b[2]+R);
  function behind(trail,d){let p=trail.at(-1);for(let i=trail.length-2;i>=0;i--){const b=trail[i],L=h(p,b);if(L>=d)return[0,1].map(k=>p[k]+(b[k]-p[k])*d/L);d-=L;p=b}return[p[0],p[1]+d]}
  function solid(p,blocks){
    for(const b of blocks){const d=h(p,b),m=b[2]+R;if(d<m){const u=d?[(p[0]-b[0])/d,(p[1]-b[1])/d]:[1,0];p[0]=b[0]+u[0]*m;p[1]=b[1]+u[1]*m}}
    p[0]=Math.max(X[0],Math.min(X[1],p[0]));p[1]=Math.max(Y[0],Math.min(Y[1],p[1]));
  }
  SQUAD.fit=(s,q,rank)=>{
    // look a little ahead so the squad folds before it reaches the gap
    const next=s.route[Math.min(s.i+8,s.route.length-1)]||s.p,dx=next[0]-s.p[0],dy=next[1]-s.p[1];
    if(!rank.every(p=>clear(p,s.blocks)&&clear([p[0]+dx,p[1]+dy],s.blocks)))q.hold=.6;else q.hold=Math.max(0,(q.hold||0)-SIM.DT);
    const out=q.dots.map((d,i)=>{const t=q.hold?behind(s.trail,i*SP):rank[i],L=h(d,t),n=Math.min(1,SPEED*SIM.DT/(L||1));return[d[0]+(t[0]-d[0])*n,d[1]+(t[1]-d[1])*n]});
    for(let k=0;k<6;k++){
      for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){const a=out[i],b=out[j],d=h(a,b);if(d<2*R){const u=d?[(b[0]-a[0])/d,(b[1]-a[1])/d]:[1,0],m=Math.min(1.5,(2*R-d)/2);for(const n of[0,1]){a[n]-=u[n]*m;b[n]+=u[n]*m}}}
      out.forEach(p=>solid(p,s.blocks));
    }
    return out;
  };
})();
