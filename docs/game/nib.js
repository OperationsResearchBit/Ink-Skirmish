/* The nib: each point gets its width once, from hand speed, so ink already laid never reshapes.
   The live layer and the sheet both paint with paintStroke, so lifting the finger changes nothing. */
function addPoint(t,p,e){
  const a=t.at(-1),d=Math.hypot(p[0]-a[0],p[1]-a[1]);
  if(d<2)return 0;
  const speed=d/Math.max(4,e.timeStamp-t.ts),press=e.pointerType==='pen'&&e.pressure?.6+e.pressure*.8:1;
  t.w.push(t.w.at(-1)*.75+Math.max(5,Math.min(13,13-speed*5))*press*.25);t.push(p);t.ts=e.timeStamp;
  return d;
}
/* The drawn path, smoothed through its midpoints. Only the newest piece can still move. */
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
function paintStroke(c,t,sk){
  const atk=t.k==='atk',col=atk?'#d92d20':'#2f5bea',line=cleanStroke(t);
  if(atk)for(let i=line.length-1,d=0;i>0&&d<80;i--){ // tapered tail
    line.w[i]*=.45+.55*d/80;
    d+=Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]);
  }
  c.save();c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle=col;c.setLineDash([]);
  if(t.bleed)c.drawImage(t.bleed,30,245,660,500);
  if(line.length<2){c.beginPath();c.arc(...line[0],atk?6:8,0,7);c.fill();c.restore();return}
  const seg=(extra,style)=>{c.strokeStyle=style;for(let i=1;i<line.length;i++){c.lineWidth=line.w[i]+extra;c.beginPath();c.moveTo(...line[i-1]);c.lineTo(...line[i]);c.stroke()}};
  if(atk&&sk===0){
    const a=c.globalAlpha;c.globalAlpha=a*.85;seg(3,'#fbf8f1');c.globalAlpha=a;InkDryQuill.attack(c,line,col); // paper rim keeps crossing arrows apart
    c.beginPath();c.arc(...line[0],line.w[0]*.65,0,7);c.fill(); // where the nib first touched
    ridges(c,line,i=>line.w[i]);
  }else{
    if(!atk)c.setLineDash([4,22]);
    c.lineWidth=atk?8:16;if(!atk&&sk===0&&line.length>1)c.strokeStyle=InkDryQuill.fade(c,line,'47,91,234');Skins.line(c,line,sk,c.lineWidth);
    if(sk===0)ridges(c,line,()=>16);
  }
  if(atk&&line.length>2){
    const [x,y]=line.at(-1),[u,v]=line.findLast(q=>Math.hypot(q[0]-x,q[1]-y)>18)||line[0],g=Math.atan2(y-v,x-u);
    const p=d=>[x-28*Math.cos(g+d),y-28*Math.sin(g+d)];
    c.strokeStyle=c.fillStyle=col;c.setLineDash([]);
    if(sk===0){c.beginPath();c.moveTo(x+8*Math.cos(g),y+8*Math.sin(g));c.lineTo(...p(-.5));c.lineTo(...p(.5));c.fill()}
    else for(const d of[-.55,.55]){c.lineWidth=8;Skins.line(c,[[x,y],p(d)],sk,8)}
  }
  c.restore();
}
