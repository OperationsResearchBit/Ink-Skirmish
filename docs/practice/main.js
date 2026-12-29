/* System: Gameplay (practice only). Draw a whole arrow, then the dot follows it. A new arrow replaces the old one.
   Guard rules mirror server/lib/rules.js; affinity numbers copy server/lib/strategy/affinity.js. */
const FOE=[530,385],GUARD=[[465,430],[595,430]],$=id=>document.getElementById(id),say=t=>$('msg').textContent=t;
let d,path,draft,trail,rally,splash,glow=false,used,known,last=0;
const cross=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)!==o(a,b,d)&&o(c,d,a)!==o(c,d,b)};
function reset(){d={p:[360,680],sprint:false,vet:true};path=[];trail=[];draft=null;rally=splash=used=known=false;say('Draw a whole arrow anywhere, then lift your finger.')}
function meet(from){
  if(glow&&d.vet){d.vet=rally=false;say('Keep Guard: the glowing line wounded the dot.')}
  if(d.sprint||rally||($('A').value==='forest'&&inside(FOE,[190,450,130])&&Math.random()<.05)){used=true;return say('Broke through: the dot counts double.')}
  if(splash){splash=false;used=true;return say('Ink Splash knocked out the guard.')}
  d.p=from;path=[];known=true;say('Stopped by the guard. Draw a new arrow: go round, or use an ability.');
}
function step(dt){
  let v=80*($('A').value==='hill'&&inside(d.p,HILL)?1.02:1)*(d.sprint?1.5:1),left=v*dt;
  while(left>0&&path.length){const q=path[0],L=hyp(d.p,q),n=L<=left?q:[0,1].map(i=>d.p[i]+(q[i]-d.p[i])*left/L),from=d.p;d.p=n;trail.push(n);
    if(L<=left)path.shift();left-=L;if(!used&&cross(from,n,...GUARD))return meet(from)}
}
function frame(now){
  step(Math.min(.05,(now-last)/1000));last=now;field(d.p);
  const seen=sees(d.p,FOE);known||=seen;
  if(known&&!used)line(GUARD,glow?'#d4af37':'#1f5aa6',glow?9:6);
  if(seen)disc(FOE,15,'#1f5aa6');else if(hyp(d.p,FOE)<HEAR){disc([545,372],34,'#1f5aa62a');c.fillStyle='#1f5aa6';c.fillText('?',545,378)}
  line(trail,'#b8292f55',3);arrow([d.p,...path].slice(0,path.length?undefined:1),'#b8292f',4,[10,7]);
  if(draft)arrow(draft,'#b8292f',5);
  disc(d.p,d.sprint?19:16,'#b8292f');
  requestAnimationFrame(frame);
}
