/* System: Presentation (sim only). Three layers: your stroke, the processed route, the walked trail. */
const cv=document.querySelector('canvas'),c=cv.getContext('2d');
function path(p,col,w,dash=[]){if(p.length<2)return;c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function circle(p,r,col){c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()}
function paint(s,q,raw,draft,alpha,show){
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,660,500);c.translate(-30,-225);
  circle(FOREST,FOREST[2],'#4f6b4555');circle(HILL,HILL[2],'#9a856955');for(const b of s.blocks)circle(b,b[2],'#98704b');
  c.fillStyle='#3a2a1c';c.font='18px Georgia';c.textAlign='center';c.fillText('forest',190,455);c.fillText('mountain',360,375);
  if(show.route){path(s.route,'#d92d2066',9);if(s.lead&&s.state==='moving')path([s.p,s.route[0]],'#d92d20',2,[3,7])}
  if(show.raw)path(raw,'#1f5aa6',2,[6,6]);
  if(show.trail){if(q)for(const t of q.trails)path(t,'#8a6a4f66',1.2);path(s.trail,'#24170e',2.5)}
  if(draft)path(draft,'#d92d20',5);
  const mid=(a,b)=>[0,1].map(k=>a[k]+(b[k]-a[k])*alpha),col=s.state==='blocked'?'#7a1410':'#d92d20';
  if(q)q.dots.forEach((d,i)=>circle(mid(q.prev[i],d),9,col));else circle(mid(s.prev,s.p),10,col);
}
