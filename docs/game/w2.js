/* System: presentation. Cosmetic capture burst particles. */
(function(g){
function rng(seed){var s=seed>>>0;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function burst(x,y,color,seed,t){var r=rng(seed),p=[];for(var i=0;i<48;i++){var a=r()*Math.PI*2,v=25+r()*90;p.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1+r()*4});}return {x:x,y:y,color:color||'#315b82',start:t,particles:p};}
function drawBurst(c,b,t){var age=t-b.start;if(age<0||age>1)return false;c.save();c.globalAlpha=1-age;c.fillStyle=b.color;c.strokeStyle=b.color;c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,4+age*34,0,Math.PI*2);c.stroke();b.particles.forEach(function(p){c.beginPath();c.arc(p.x+p.vx*age,p.y+p.vy*age,Math.max(.1,p.r*(1-age)),0,Math.PI*2);c.fill();});c.restore();return true;}
g.WoodlandMini.makeBurst=burst;g.WoodlandMini.drawBurst=drawBurst;
})(window);
