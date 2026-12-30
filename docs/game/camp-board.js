/* Chapter boards: the pen sketches each shape's outline, then the painting soaks in (EAS-003). */
const SVGP=document.createElementNS('http://www.w3.org/2000/svg','path');
function drawBoard(c,sc,prog){
  const items=sc.art[0][1],L=sc._len||(sc._len=items.map(([,d])=>(SVGP.setAttribute('d',d),SVGP.getTotalLength())));
  const sketch=Math.min(1,prog/.75),soak=Math.max(0,(prog-.75)/.25),n=sketch*(items.length-1);
  let tip=null;c.save();c.strokeStyle='#5d6355';c.lineWidth=1.8;c.lineCap=c.lineJoin='round';
  if(soak<1)items.forEach(([st,d,x,y],i)=>{ // item 0 is the paper; unlined shapes are mist
    const k=Math.min(1,n-i+1);if(!i||k<=0||(typeof st!=='string'&&!st[2]))return;
    c.save();c.translate(x||0,y||0);c.setLineDash([L[i]*k,L[i]+1]);c.stroke(new Path2D(d));c.restore();
    if(k<1){SVGP.setAttribute('d',d);const q=SVGP.getPointAtLength(L[i]*k);tip=[[q.x+(x||0),q.y+(y||0)],'#5d6355']}
  });
  c.globalAlpha=soak;if(soak)c.drawImage(paintBoard(sc),0,0,600,380);c.restore();
  return tip;
}
