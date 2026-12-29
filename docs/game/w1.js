/* System: presentation. Cosmetic pond ripple rendering. */
(function(g){
function lake(c,l,t){c.save();c.beginPath();c.ellipse(l.x,l.y,l.rx,l.ry,0,0,Math.PI*2);c.fillStyle='#8ab5bd';c.fill();c.clip();for(var i=0;i<10;i++){var y=l.y-l.ry+(i+.5)*l.ry/5;var shift=Math.sin(t*.7+i)*8;c.beginPath();for(var j=0;j<=30;j++){var x=l.x-l.rx+j*l.rx/15,yy=y+Math.sin(j*.3+t*.8+i)*4+shift;if(!j)c.moveTo(x,yy);else c.lineTo(x,yy);}c.strokeStyle=i%2?'rgba(37,91,113,.32)':'rgba(235,248,237,.55)';c.lineWidth=2;c.stroke();}var a=t*.5;c.translate(l.x,l.y);c.rotate(a);c.strokeStyle='rgba(42,93,112,.45)';c.beginPath();for(var k=0;k<55;k++){var rad=k*.35,ang=k*.19;var x=Math.cos(ang)*rad,y=Math.sin(ang)*rad*.55;if(!k)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();c.restore();}
g.WoodlandMini.drawLake=lake;
})(window);
