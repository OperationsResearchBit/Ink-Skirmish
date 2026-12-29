/* System: presentation. Deterministic woodland cabins, paths and huts. */
(function(g){
function rng(seed){var s=seed>>>0;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function cabins(forests,seed,allowed){var r=rng(seed),out=[]; forests.forEach(function(f,i){if(r()>.62)return;var a=r()*Math.PI*2,d=f.radius+16,x=f.x+Math.cos(a)*d,y=f.y+Math.sin(a)*d*.72;if(allowed&&!allowed(x,y))return;out.push({id:'cabin-'+i,x:x,y:y,xp:r()<.72?8+Math.floor(r()*25):0});});return out;}
function trail(c,points){if(points.length<2)return;c.save();c.beginPath();c.moveTo(points[0][0],points[0][1]);points.slice(1).forEach(function(p){c.lineTo(p[0],p[1]);});c.strokeStyle='#82684c';c.lineWidth=8;c.lineJoin='round';c.lineCap='round';c.stroke();c.strokeStyle='#d4bc91';c.lineWidth=5;c.stroke();c.restore();}
function cabin(c,x,y){c.save();c.translate(x,y);c.fillStyle='#98704b';c.strokeStyle='#473a32';c.lineWidth=1.8;c.fillRect(-13,-5,26,18);c.strokeRect(-13,-5,26,18);for(var i=0;i<3;i++){c.beginPath();c.moveTo(-13,i*5);c.lineTo(13,i*5);c.stroke();}c.fillStyle='#62473a';c.beginPath();c.moveTo(-17,-5);c.lineTo(0,-20);c.lineTo(17,-5);c.closePath();c.fill();c.stroke();c.fillStyle='#45352b';c.fillRect(-3,3,6,10);c.restore();}
g.WoodlandMini={generateCabins:cabins,drawTrail:trail,drawCabin:cabin};
})(window);
