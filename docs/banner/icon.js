/* Small banner icon next to a player's name and on their HQ. */
(function(B){
B.icon=function(c,x,y,s){
  const P=B.PAL[B.cfg.color],h=s,w=s*.8;
  c.save();c.translate(x,y);c.lineCap='round';
  c.strokeStyle='#6b4a2b';c.lineWidth=s*.1;c.beginPath();c.moveTo(-w*.6,-h*.55);c.lineTo(w*.6,-h*.55);c.stroke();
  c.fillStyle=P.c;c.beginPath();c.moveTo(-w*.5,-h*.5);c.lineTo(w*.5,-h*.5);c.lineTo(w*.5,h*.55);c.lineTo(0,h*.35);c.lineTo(-w*.5,h*.55);c.closePath();c.fill();
  c.lineWidth=s*.07;c.strokeStyle=P.t;c.stroke();
  c.fillStyle=P.t;c.translate(0,-h*.05);B.emblem(c,B.cfg.emblem,w*.28);c.restore();
};
/* Icon just left of a centered name, so it never covers the first letter. */
B.nameIcon=function(c,text,cx,y,px,s){
  c.save();c.font='900 '+px+'px Nunito, sans-serif';const w=c.measureText(text).width;c.restore();
  B.icon(c,Math.max(cx-w/2-s*.6,cx-145+s*.5),y,s);
};
})(window.BN);
