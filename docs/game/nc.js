/* System: presentation. Smooth stroke paths through midpoints. */
function cleanStroke(t){
  const w=i=>t.w?t.w[i]:5+5*Math.min(1,i/8),out=[t[0]],ws=[w(0)];
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  for(let i=1;i<t.length-1;i++){
    const a=mid(t[i-1],t[i]),c=t[i],b=mid(t[i],t[i+1]),n=Math.min(12,Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4)));
    for(let j=1;j<=n;j++){const u=j/n,v=1-u;out.push([0,1].map(k=>v*v*a[k]+2*v*u*c[k]+u*u*b[k]));ws.push(w(i-1)*v+w(i)*u)}
  }
  if(t.length>1){out.push(t.at(-1));ws.push(w(t.length-1))}
  out.w=ws;return out;
}
