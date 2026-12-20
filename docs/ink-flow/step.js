/* One tick of the ink. The page map is carried by the flow; once the hand stops it slowly flows back (Esc: quickly). */
FLOW.step=dt=>{
  const F=FLOW,{NX,NY,S}=F;let top=0;
  F.advect(F.u2,F.u,dt);F.advect(F.v2,F.v,dt);[F.u,F.u2]=[F.u2,F.u];[F.v,F.v2]=[F.v2,F.v];
  F.project();
  const keep=Math.pow(.55,dt*3);
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){
    const e=Math.min(1,Math.min(i,NX-1-i,j,NY-1-j)/4)*keep;F.u[k]*=e;F.v[k]*=e;
  }
  F.advect(F.dx2,F.dx,dt,1);F.advect(F.dy2,F.dy,dt,2);[F.dx,F.dx2]=[F.dx2,F.dx];[F.dy,F.dy2]=[F.dy2,F.dy];
  F.idle+=dt;
  const back=Math.exp(-dt*(F.settle?4:F.idle>2.5?1.2:.12));
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){ // the banner frame (outer ~9%) never moves
    const m=Math.min(1,Math.max(0,Math.min(i,NX-1-i,j,NY-1-j)-4)/5)*back;
    const d=Math.min(.45,Math.max(-.45,F.dx[k]*m)),e=Math.min(.45,Math.max(-.45,F.dy[k]*m));
    F.dx[k]=d;F.dy[k]=e;top=Math.max(top,Math.abs(d),Math.abs(e),Math.abs(F.u[k])*.1);
  }
  if(top<.0015){F.dx.fill(0);F.dy.fill(0);F.u.fill(0);F.v.fill(0);F.awake=false;F.settle=false}
};
