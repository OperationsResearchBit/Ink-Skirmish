/* System: presentation. Paint attack and guard strokes. */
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
