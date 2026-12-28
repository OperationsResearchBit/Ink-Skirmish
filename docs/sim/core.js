/* System: Gameplay (sim only). Fixed-step movement along a drawn route. No drawing code. */
const SIM=(()=>{
  const DT=1/60,SPEED=90,R=10,h=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const make=(at,blocks=[])=>({p:[...at],prev:[...at],blocks,route:[],i:0,trail:[[...at]],lead:false,len:0,done:0,hits:0,t:0,state:'idle'});
  // A new route replaces the old one at once. The walk to its start is a visible lead-in.
  function order(s,route){s.route=route.map(q=>[...q]);s.i=0;s.lead=true;s.from=null;s.gap=null;s.done=0;s.len=route.slice(1).reduce((n,q,i)=>n+h(q,route[i]),0);s.state='moving'}
  function step(s){
    s.prev=[...s.p];if(s.state!=='moving')return;s.t+=DT;
    let left=SPEED*DT*(s.pace??1);
    while(left>0&&s.i<s.route.length){
      const q=s.route[s.i],L=h(s.p,q),part=Math.min(L,left,4),n=L?[0,1].map(k=>s.p[k]+(q[k]-s.p[k])*part/L):q;
      if(s.blocks.some(b=>h(n,b)<b[2]+R&&h(n,b)<h(s.p,b))){s.hits++;s.state='blocked';return}
      if(!s.lead)s.done+=part;
      s.p=n;s.trail.push(n);left-=part;
      if(part>=L-1e-9){s.i++;s.lead=false;s.from??=s.trail.length-1}
    }
    if(s.i>=s.route.length)s.state='arrived';
  }
  function offset(p,r){let best=Infinity;for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],x=b[0]-a[0],y=b[1]-a[1],u=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));best=Math.min(best,h(p,[a[0]+x*u,a[1]+y*u]))}return best}
  return{DT,make,order,step,offset,h};
})();
if(typeof module==='object')module.exports=SIM;
