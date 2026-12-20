/* Banner shapes: the cloth outline and the five emblems. */
(function(B){
const W=B.W,H=B.H;
B.shape=function(c){c.beginPath();c.moveTo(8,44);c.lineTo(W-8,44);c.lineTo(W-8,H-6);c.lineTo(W/2,H-56);c.lineTo(8,H-6);c.closePath()};
B.emblem=function(c,k,r){
  c.beginPath();
  const poly=a=>a.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*r,p[1]*r));
  if(k===0){c.moveTo(0,-r);c.bezierCurveTo(r*.9,-r*.1,r*.9,r*.95,0,r*.95);c.bezierCurveTo(-r*.9,r*.95,-r*.9,-r*.1,0,-r)}
  else if(k===1){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}}
  else if(k===2)poly([[-1,.6],[-1,-.5],[-.5,0],[0,-.7],[.5,0],[1,-.5],[1,.6]]);
  else if(k===3)poly([[.2,-1],[-.6,.1],[-.05,.1],[-.25,1],[.6,-.15],[.05,-.15]]);
  else{c.moveTo(-r*.8,r*.8);c.quadraticCurveTo(-r*1.1,-r*.9,r*.9,-r*.9);c.quadraticCurveTo(r*1.1,r*.9,-r*.8,r*.8)}
  c.closePath();c.fill();
};
})(window.BN);
