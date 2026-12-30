/* Campaign maps drawn like a video scribe: wobbly marker lines that draw themselves in. */
const CSTY={r:['#9cc5e8',10],p:['#8a7f6a',3],h:['#2b2b2b',3],t:['#4b8a5a',3]};
const cLine=e=>e[0]==='h'?[[e[1]-26,e[2]+10],[e[1]-14,e[2]-6],[e[1]-4,e[2]-16],[e[1]+6,e[2]-8],[e[1]+20,e[2]+6],[e[1]+30,e[2]+10]]
 :e[0]==='t'?[[e[1],e[2]+16],[e[1],e[2]+2],[e[1]-10,e[2]-2],[e[1]-8,e[2]-14],[e[1],e[2]-20],[e[1]+9,e[2]-14],[e[1]+10,e[2]-2],[e[1],e[2]+2]]:e[1];
function wob(p,z){const o=[];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],n=Math.max(2,Math.hypot(b[0]-a[0],b[1]-a[1])/10|0);
  for(let k=0;k<n;k++){const u=k/n,s=Math.sin((i*7+k)*1.9+z)*1.6;o.push([a[0]+(b[0]-a[0])*u+s,a[1]+(b[1]-a[1])*u-s])}}o.push(p.at(-1));return o}
function drawMap(c,sc,prog){
  if(sc.img&&sc.img.naturalWidth){c.globalAlpha=prog;c.drawImage(sc.img,0,0,600,380);c.globalAlpha=1;return null}
  if(sc.art[0]&&sc.art[0][0]==='b'){drawBoard(c,sc.art[0][1],prog);return null}
  const L=sc._l||(sc._l=sc.art.map((e,i)=>({k:e[0],p:wob(cLine(e),i)}))),tot=L.reduce((n,l)=>n+l.p.length,0);
  let left=Math.floor(prog*tot),tip=null;c.lineCap=c.lineJoin='round';
  for(const l of L){if(left<=0)break;const n=Math.min(left,l.p.length),s=CSTY[l.k];left-=n;
    c.strokeStyle=s[0];c.lineWidth=s[1];c.globalAlpha=l.k==='r'?.8:1;c.setLineDash(l.k==='p'?[8,8]:[]);
    c.beginPath();l.p.slice(0,n).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();tip=[l.p[n-1],s[0]]}
  c.globalAlpha=1;c.setLineDash([]);return tip;
}
