/* EAS-003: paints a chapter board in the approved sample's soft watercolour style, once, offscreen. */
const PAINT={l:['#e6e0c8','#9aa08a'],m:['#bcc2a4','#8d977d'],w:['#9fbfc0','#6f969a'],t:['#8a9e86','#6f846c'],
 s:['#f4f2e8','#a9bab8'],b:['#b9786a','#8a574e'],u:['#7391a2','#4d687a'],f:['#cf9270','#9c6650'],i:[0,'#6d7564'],n:[0,'#8f9a86']};
function paintBoard(sc){
  if(sc.img&&sc.img.naturalWidth)return sc.img;
  if(sc._p)return sc._p;
  const v=sc._p=document.createElement('canvas');v.width=1200;v.height=760;
  const c=v.getContext('2d');c.scale(2,2);c.lineCap=c.lineJoin='round';
  for(const [st,d,x,y] of sc.art[0][1]){
    const [fill,a,line,w]=typeof st==='string'?[PAINT[st][0],1,PAINT[st][1],2]:st,p=new Path2D(d);
    c.save();c.translate(x||0,y||0);c.globalAlpha=a*.92;
    if(fill){c.fillStyle=fill;c.fill(p);
      const g=c.createLinearGradient(0,0,120,380);g.addColorStop(0,'#ffffff55');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#4f6b5a30');
      c.fillStyle=g;c.fill(p)}
    if(line){c.strokeStyle=line;for(const [k,o] of [[5,.14],[1,.45]]){c.lineWidth=w*k;c.globalAlpha=a*o;c.stroke(p)}}
    c.restore();
  }
  for(const [x,y,rx,ry] of [[150,90,190,34],[440,150,200,30],[250,285,230,28]]){ // mist
    c.save();c.translate(x,y);c.scale(rx/ry,1);const g=c.createRadialGradient(0,0,0,0,0,ry);
    g.addColorStop(0,'#fbf8ee80');g.addColorStop(1,'#fbf8ee00');c.fillStyle=g;c.fillRect(-ry,-ry,ry*2,ry*2);c.restore();
  }
  return v;
}
