/* The cast as full-body marker people. Feet at 0,0, about 46 tall. Art team. */
function person(g,i,color,k,tier){
  i%=CAST.length;const p=CAST[i];
  const L=(a,fill,w=1.3,open)=>{g.beginPath();a.forEach(([x,y],n)=>g[n?'lineTo':'moveTo'](x+Math.sin((n+i*7)*91)*.4,y+Math.sin((n+i*3)*47)*.4));if(!open)g.closePath();if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=w;g.stroke()};
  const O=(x,y,rx,ry,fill,w)=>L(Array.from({length:16},(_,a)=>[x+Math.cos(a*.393)*rx,y+Math.sin(a*.393)*ry]),fill,w);
  g.save();g.strokeStyle='#2b2b2b';g.lineCap=g.lineJoin='round';
  g.globalAlpha=.35;g.fillStyle=color;g.fillRect(-12,-1,24,4);g.globalAlpha=1;
  L([[-4,-11],[-5,0],[-9,0]],0,2.2,1);L([[4,-11],[5,0],[9,0]],0,2.2,1);
  L([[-7,-26],[7,-26],[10,-10],[-10,-10]],['#c4c2be','#e6e3de','#aaa8a4','#8c8b88','#d8d5cf'][i]);
  L([[-7,-24],[-12,-17],[-11,-12]],0,2,1);L([[7,-24],[13,-18],[15,-22]],0,2,1);
  O(0,-35,9,9.5,'#f1eee8');
  O(-3.3,-35,.7,1,'#2b2b2b');O(3.3,-35,.7,1,'#2b2b2b');
  L([[-3,-30.5],[0,i===4?-31:-29.5],[3,-30.5]],0,1,1);
  if(tier)L([[-7,-27],[7,-27],[5,-23],[-4,-23],[-13,-18],[-10,-26]],color);
  props(p.prop,L,O);
  L([[-9,-22],[-6,-19],[-3,-22]],0,1.2,1);
  const pin={chevron:[[2,-15],[5,-19],[8,-15],[5,-17]],bar:[[2,-18],[8,-18],[8,-15],[2,-15]],star:[[5,-20],[6,-17],[9,-17],[7,-15],[8,-12],[5,-14],[2,-12],[3,-15],[1,-17],[4,-17]],diamond:[[5,-20],[8,-16],[5,-12],[2,-16]],moon:[[7,-20],[2,-18],[2,-14],[7,-12],[5,-16]]};
  L(pin[p.pin],tier?color:'#fff',.9);
  if(k==='atk'){L([[15,-22],[19,-40]],0,2,1);L([[19,-39],[16,-44],[22,-50],[23,-42]],'#2b2b2b')}
  else if(k==='def')L([[10,-25],[19,-21],[18,-12],[13,-6],[8,-13]],'#fbf8f1',1.8);
  g.restore();
}
