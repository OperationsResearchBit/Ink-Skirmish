/* System: Presentation. Paints the practice field. Values follow the game's vellum, ink and road style. */
const cv=document.querySelector('canvas'),c=cv.getContext('2d');
const ROADS=[[170,350],[360,500],[550,350]].map(([x,y])=>[[360,690],[(360+x)/2+(x<360?-25:25),(690+y)/2],[x,y]]);
function line(p,col,w,dash=[]){if(p.length<2)return;c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function disc(p,r,col){c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()}
function arrow(p,col,w,dash){line(p,col,w,dash);if(p.length<2)return;const b=p.at(-1),a=p.findLast(q=>hyp(q,b)>12)||p[0],t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  line([-1,0,1].map(s=>s?[b[0]-18*Math.cos(t+s*.5),b[1]-18*Math.sin(t+s*.5)]:b),col,w)}
function field(eye){
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,660,500);c.translate(-30,-225);
  for(const r of ROADS){line(r,'#82684c',9);line(r,'#d4bc91',6)}
  disc(FOREST,FOREST[2],'#4f6b4555');disc(HILL,HILL[2],'#9a856955');
  c.fillStyle='#d4af3726';c.beginPath();view(eye).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.fill();
  c.setLineDash([3,8]);c.strokeStyle='#8a6a1f88';c.lineWidth=1.5;c.beginPath();c.arc(eye[0],eye[1],HEAR,0,7);c.stroke();c.setLineDash([]);
  for(const b of BLOCKS)disc(b,b[2],'#98704b');
  c.fillStyle='#3a2a1c';c.textAlign='center';c.font='18px Georgia';c.fillText('forest',190,455);c.fillText('mountain',360,375);
}
