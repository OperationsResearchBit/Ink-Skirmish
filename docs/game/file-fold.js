/* System: Presentation. Port of sim/fit.js: a rank that will not fit inside the field walks in single file. Looks only. */
(function(g){
  const X0=39,X1=681,SP=24,N=40,safe=/[?&]safe=1\b/.test(g.location&&g.location.search); // ?safe=1: old ranks
  // path(f) gives the point at fraction f of the route; j is the dot's place in a rank of n
  function fold(path,f,j,n,gap){
    const c=path(f),half=(n-1)/2*gap,rank=[c[0]+(j-(n-1)/2)*gap,c[1]];
    const room=Math.min(c[0]-X0,X1-c[0]);
    const w=safe||n<2?0:Math.max(0,Math.min(1,(half-room)/20)); // ease over 20 units
    let back=j*SP,p=path(f),i=Math.round(f*N);
    for(;i>0&&back>0;i--){const b=path((i-1)/N),L=Math.hypot(b[0]-p[0],b[1]-p[1]);
      if(L>=back){p=[p[0]+(b[0]-p[0])*back/L,p[1]+(b[1]-p[1])*back/L];back=0}else{back-=L;p=b}}
    const x=rank[0]+(p[0]-rank[0])*w,y=rank[1]+(p[1]+back-rank[1])*w;
    return safe?rank:[Math.max(X0,Math.min(X1,x)),y];
  }
  g.FileFold=fold;
})(typeof window==='object'?window:globalThis);
