/* Bilinear lookup in a field, and carrying a field along the flow. */
FLOW.samp=(a,x,y)=>{
  const {NX,NY}=FLOW,gx=Math.min(NX-1.001,Math.max(0,x*NX-.5)),gy=Math.min(NY-1.001,Math.max(0,y*NY-.5));
  const i=gx|0,j=gy|0,fx=gx-i,fy=gy-j,k=i+j*NX;
  return (a[k]*(1-fx)+a[k+1]*fx)*(1-fy)+(a[k+NX]*(1-fx)+a[k+NX+1]*fx)*fy;
};
// dst = src carried by (u,v) for dt seconds; sub is subtracted afterwards (the page map needs the step itself taken off).
FLOW.advect=(dst,src,dt,sub)=>{
  const {NX,NY,u,v,samp}=FLOW;
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){
    const sx=u[k]*dt,sy=v[k]*dt;
    dst[k]=samp(src,(i+.5)/NX-sx,(j+.5)/NY-sy)-(sub?sub===1?sx:sy:0);
  }
};
