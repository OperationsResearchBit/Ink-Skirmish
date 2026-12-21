/* Army tab roster: marker portraits. The insignia gains colour and pips as you rank up. */
function portrait(c,p,tier,seed){
  const g=c.getContext('2d'),j=i=>Math.sin((seed+i)*91.7)*1.2;
  const path=(a,fill,open)=>{g.beginPath();a.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x+j(i),y+j(i+40)));if(!open)g.closePath();if(fill){g.fillStyle=fill;g.fill()}g.stroke()};
  const oval=(x,y,rx,ry,fill)=>path(Array.from({length:18},(_,a)=>[x+Math.cos(a*.349)*rx,y+Math.sin(a*.349)*ry]),fill);
  g.fillStyle='#fbf8f1';g.fillRect(0,0,72,88);g.strokeStyle='#2b2b2b';g.lineWidth=1.8;g.lineJoin=g.lineCap='round';
  path([[10,88],[16,62],[28,55],[44,55],[56,62],[62,88]],'#c4c2be');oval(36,36,15,19,'#e6e3de');
  path([[21,32],[24,19],[36,15],[48,19],[51,32],[44,24],[30,24]],'#8c8b88');
  oval(30,36,1,1.5);oval(42,36,1,1.5);path([[31,47],[36,49],[42,46]],0,1);
  if(p.prop==='glasses'){oval(30,36,5,4);oval(42,36,5,4)}
  if(p.prop==='band')path([[21,25],[36,21],[51,25],[50,29],[36,26],[22,29]],'#fff');
  if(p.prop==='bun')oval(36,13,8,6,'#c4c2be');
  if(p.prop==='cap')path([[20,26],[24,14],[44,13],[50,23],[62,27]],'#6e6d6a');
  if(p.prop==='mug'){path([[8,66],[22,66],[20,82],[10,82]],'#fff');path([[21,69],[27,72],[21,77]],0,1)}
  const pins={chevron:[[42,70],[47,65],[52,70]],bar:[[41,66],[53,66],[53,71],[41,71]],star:[[47,62],[49,67],[54,67],[50,70],[52,75],[47,72],[42,75],[44,70],[40,67],[45,67]],diamond:[[47,62],[53,69],[47,76],[41,69]],moon:[[50,63],[43,66],[43,73],[50,76],[47,70]]};
  path(pins[p.pin],tier?'#d92d20':'#fff',p.pin==='chevron');
  for(let i=0;i<tier;i++)oval(41+i*6,81,1.8,1.8,'#d92d20');
}
