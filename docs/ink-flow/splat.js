/* Push the ink: add velocity (fractions of the sheet per second) along a stroke from a to b. r is the radius. */
FLOW.splat=(ax,ay,bx,by,vx,vy,r=.07)=>{
  const {NX,NY,u,v}=FLOW,n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/(r*.6)));
  for(let s=0;s<=n;s++){
    const cx=ax+(bx-ax)*s/n,cy=ay+(by-ay)*s/n;
    const x0=Math.max(0,Math.floor((cx-r*2.5)*NX)),x1=Math.min(NX-1,Math.ceil((cx+r*2.5)*NX));
    const y0=Math.max(0,Math.floor((cy-r*2.5)*NY)),y1=Math.min(NY-1,Math.ceil((cy+r*2.5)*NY));
    for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
      const dx=(i+.5)/NX-cx,dy=((j+.5)/NY-cy)*.8,w=.5*Math.exp(-(dx*dx+dy*dy)/(r*r)),k=j*NX+i;
      u[k]+=(vx-u[k])*w;v[k]+=(vy-v[k])*w;
    }
  }
  FLOW.awake=true;FLOW.idle=0;
};
