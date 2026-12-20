const sendOrder=t=>tx({t:'order',k:t.k,pts:sentPts(t)});
let battle=null;
function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke()}
function along(path,f){ // point a fraction f of the way along a drawn line
  const d=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1]));
  let left=d.reduce((a,b)=>a+b,0)*f;
  for(let i=0;i<d.length;i++){if(left<=d[i]){const t=left/(d[i]||1);return [0,1].map(n=>path[i][n]+(path[i+1][n]-path[i][n])*t)}left-=d[i]}
  return path.at(-1);
}
