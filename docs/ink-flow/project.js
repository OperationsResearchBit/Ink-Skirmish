/* Make the flow swirl instead of bunch up: solve for pressure and take its slope out of the velocity. */
FLOW.project=(iters=14)=>{
  const {NX,NY,u,v,p,div}=FLOW,at=(a,i,j)=>a[Math.min(NY-1,Math.max(0,j))*NX+Math.min(NX-1,Math.max(0,i))];
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){div[k]=(at(u,i+1,j)-at(u,i-1,j)+at(v,i,j+1)-at(v,i,j-1))/2;p[k]=0}
  for(let n=0;n<iters;n++)for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++)
    p[k]=(at(p,i-1,j)+at(p,i+1,j)+at(p,i,j-1)+at(p,i,j+1)-div[k])/4;
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){
    u[k]-=(at(p,i+1,j)-at(p,i-1,j))/2;v[k]-=(at(p,i,j+1)-at(p,i,j-1))/2;
  }
};
