// Draw style is the command: a loop near the tip circles round, a quick stroke charges, a slow one sneaks.
function styleOf(t){
  if(t.k!=='atk'||t.length<3)return;
  const turn=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
  for(let i=Math.floor(t.length*.5)+1;i<t.length;i++)for(let j=Math.floor(t.length*.4)+1;j<i-1;j++)
    if(turn(t[i-1],t[i],t[j-1])*turn(t[i-1],t[i],t[j])<0&&turn(t[j-1],t[j],t[i-1])*turn(t[j-1],t[j],t[i])<0)return'loop';
  const len=t.reduce((n,q,i)=>i?n+Math.hypot(q[0]-t[i-1][0],q[1]-t[i-1][1]):0,0),speed=len/Math.max(1,performance.now()-t.t0);
  return speed>1.6?'charge':speed<.35?'sneak':undefined;
}
const sendOrder=(t,done)=>{t.style=styleOf(t);tx({t:'order',k:t.k,pts:sentPts(t),style:t.style,done})}; // done: the pen lifted, so the order locks
let battle=null;
function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke()}
function along(path,f){ // point a fraction f of the way along a drawn line
  const d=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1]));
  let left=d.reduce((a,b)=>a+b,0)*f;
  for(let i=0;i<d.length;i++){if(left<=d[i]){const t=left/(d[i]||1);return [0,1].map(n=>path[i][n]+(path[i+1][n]-path[i][n])*t)}left-=d[i]}
  return path.at(-1);
}
