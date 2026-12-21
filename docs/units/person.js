/* The cast as flowing brush portraits: no straight edges. S draws one smooth shape. Art team. */
function S(g,a,fill,w=.9,open){
  const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],n=a.length;g.beginPath();
  g.moveTo(...(open?a[0]:m(a[n-1],a[0])));
  a.forEach((p,i)=>{if(!open||(i&&i<n-1))g.quadraticCurveTo(...p,...m(p,a[(i+1)%n]))});
  if(open)g.quadraticCurveTo(...a[n-2],...a[n-1]);else g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}if(w){g.lineWidth=w;g.stroke()}
}
function bust(g,i,color,tier){
  g.save();g.strokeStyle='#232323';g.lineCap=g.lineJoin='round';
  S(g,[[-28,40],[-24,23],[-9,15],[0,20],[9,15],[24,23],[28,40],[0,42]],'#8f8d88',1.3);
  S(g,[[6,20],[24,25],[27,39],[10,40]],'rgba(0,0,0,.2)',0);
  S(g,[[-9,15],[-3,27],[0,20],[3,27],[9,15]],'#e8e5df');
  S(g,[[10,29],[16,27],[21,30],[16,31]],0,.8,1);
  if(tier)S(g,[[-10,13],[0,19],[10,13],[8,21],[1,23],[5,34],[-4,24],[-8,21]],color);
  face(g,i);gear(g,i);
  const y=i%2?-1:1;S(g,[[-21,28],[-17,25+y*2],[-13,28],[-17,31]],tier?color:'#e8e5df',.8);
  g.restore();
}
function person(g,i,color,k,tier){
  g.save();g.strokeStyle='#232323';g.lineCap='round';
  g.globalAlpha=.4;S(g,[[-13,1],[0,-3],[13,1],[0,4]],color,0);g.globalAlpha=1;
  S(g,[[-4,-12],[-6,-5],[-7,0]],0,2.6,1);S(g,[[4,-12],[5,-5],[8,0]],0,2.6,1);
  g.save();g.translate(0,-30);g.scale(.5,.5);bust(g,i%CAST.length,color,tier);g.restore();
  if(k==='atk'){S(g,[[11,-16],[17,-26],[21,-40]],0,2.2,1);S(g,[[21,-38],[17,-45],[23,-52],[25,-43]],'#232323')}
  else if(k==='def')S(g,[[8,-24],[20,-22],[18,-10],[13,-5],[9,-11]],'#fbf8f1',1.6);
  g.restore();
}
