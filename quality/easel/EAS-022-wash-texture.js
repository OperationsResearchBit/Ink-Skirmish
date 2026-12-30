/* System: presentation. Watercolour wash texture for the opt-in Pixi layer (EAS-022). */
window.PixiWashTexture=(()=>{
const W=660,H=500,C=[[176,42,30],[36,74,176]],D=[[108,22,18],[20,44,120]];
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const rgba=(c,a)=>'rgba('+c+','+a+')';
function draw(cv,pts,side){
  const g=cv.getContext('2d'),p=pts.map(q=>[q[0]-30,q[1]-245]),y0=p.reduce((s,q)=>s+q[1],0)/p.length;
  g.clearRect(0,0,W,H);g.save();g.lineCap=g.lineJoin='round';
  for(let k=0;k<2;k++){
    const t=k?side:1-side,edge=k?H+30:-30,r=rng(733+t*191);
    g.save();g.beginPath();g.moveTo(-30,edge);g.lineTo(-30,p[0][1]);g.lineTo(p[0][0],p[0][1]);
    for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=(a[0]+b[0])/2;g.bezierCurveTo(m,a[1],m,b[1],b[0],b[1])}
    g.lineTo(W+30,p.at(-1)[1]);g.lineTo(W+30,edge);g.closePath();g.clip();
    const lg=g.createLinearGradient(0,y0,0,edge);
    lg.addColorStop(0,rgba(C[t],.15));lg.addColorStop(1,rgba(C[t],.06));
    g.fillStyle=lg;g.fillRect(-30,-30,W+60,H+60);
    for(let i=0;i<9;i++){
      const bx=10+r()*640,by=k?y0+20+r()*270:y0-20-r()*270,rad=45+r()*85,a=.035+r()*.05,rg=g.createRadialGradient(bx,by,0,bx,by,rad);
      rg.addColorStop(0,rgba(r()<.5?D[t]:C[t],a));rg.addColorStop(1,rgba(C[t],0));
      g.fillStyle=rg;g.beginPath();g.arc(bx,by,rad,0,7);g.fill();
    }
    g.beginPath();g.moveTo(p[0][0],p[0][1]);
    for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=(a[0]+b[0])/2;g.bezierCurveTo(m,a[1],m,b[1],b[0],b[1])}
    for(const [w,a] of [[30,.045],[16,.055],[7,.065]]){g.strokeStyle=rgba(D[t],a);g.lineWidth=w;g.stroke()}
    g.strokeStyle=rgba(D[t],.05);g.lineWidth=2;
    for(const [x,y,rad] of k?[[235,395,16],[430,420,13]]:[[70,55,15],[590,65,14]]){g.beginPath();g.arc(x,y,rad,3.5,5.4);g.stroke();g.beginPath();g.arc(x,y,rad+9,3.7,5.1);g.stroke()}
    g.fillStyle=rgba(D[t],.028);for(let i=0;i<60;i++)g.fillRect(r()*W,r()*H,1.5,1.5);
    g.restore();
  }
  g.restore();
}
return{draw};
})();
