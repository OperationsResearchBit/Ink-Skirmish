/* Screen point -> sheet coordinates through the waving mesh */
function pick(e){
  const r=view.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  for(let t=0;t<idx.length;t+=3){
    const q=[idx[t],idx[t+1],idx[t+2]],[A,B,C]=q.map(i=>pos[i]);
    const den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);
    const a=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/den,b=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/den,c=1-a-b;
    if(a>=0&&b>=0&&c>=0)return FLOW.unwarp([0,1].map(n=>q.reduce((m,i,w)=>m+[a,b,c][w]*(n?(i/(N+1)|0)/M*Banner.H-Banner.Y:i%(N+1)/N*Banner.W-Banner.X),0)));
  }
}
const inside=(p,x,y,w,h)=>p&&p[0]>=x&&p[0]<=x+w&&p[1]>=y&&p[1]<=y+h;
