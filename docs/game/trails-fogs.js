/* System: Presentation. trails drawing, part 5 of 12. */
/* Fog of war: enemy orders show only as ink soaking through the paper. Guards are much fainter. */
var fogs={},mySquad=null;
/* Enemy ink soaking through from the back of the sheet: a blotchy stain with a darker tide line, paper fibres and
   stipple dots (the dots tell it apart from your own lines without relying on colour). Drawn once per team, then reused. */
const STAINS=[];
function stain(k){
  if(STAINS[k])return STAINS[k];
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),rgb=BLEED[k];
  const blob=r=>{g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=r*(1+.3*Skins.h(i%40+k*7)+.1*Math.sin(a*5));g.lineTo(64+Math.cos(a)*q,64+Math.sin(a)*q*.82)}g.closePath()};
  const wash=g.createRadialGradient(64,64,4,64,64,58);wash.addColorStop(0,`rgba(${rgb},.55)`);wash.addColorStop(1,`rgba(${rgb},.12)`);
  blob(46);g.fillStyle=wash;g.fill();
  g.lineJoin='round';for(const [w,al] of [[9,.1],[3,.45]]){g.lineWidth=w;g.strokeStyle=`rgba(${rgb},${al})`;g.stroke()} // soft edge, tide line
  g.strokeStyle=`rgba(${rgb},.3)`;g.lineWidth=1;
  for(let i=0;i<26;i++){const a=i*2.4,r=34+(i*17%20),x=64+Math.cos(a)*r,y=64+Math.sin(a)*r*.82;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*9+Skins.h(i)*6,y+Math.sin(a)*7);g.stroke()}
  g.fillStyle=`rgba(${rgb},.75)`;
  for(let i=0;i<30;i++){const a=i*2.4,r=Math.sqrt(i/30)*38;g.beginPath();g.arc(64+Math.cos(a)*r,64+Math.sin(a)*r*.82,1.7,0,7);g.fill()}
  return STAINS[k]=c;
}
