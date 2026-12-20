/* Banner cloth body: fill, pattern, light and shade, trim. build() paints the whole layer. */
(function(B){
const W=B.W,H=B.H;
B.body=function(c,P){
  c.save();B.shape(c);c.fillStyle=P.c;c.fill();c.clip();
  c.fillStyle=c.strokeStyle=P.p;
  B.drawPat(c,B.cfg.pattern,W,H,1);
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.22)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  const g2=c.createLinearGradient(0,0,W,0);g2.addColorStop(0,'rgba(0,0,0,.16)');g2.addColorStop(.08,'rgba(0,0,0,0)');g2.addColorStop(.92,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.16)');
  c.fillStyle=g2;c.fillRect(0,0,W,H);
  B.shape(c);c.lineWidth=20;c.strokeStyle=P.t;c.stroke();
  c.fillStyle=P.t;c.fillRect(8,94,W-16,4);
  c.restore();
};
B.build=function(){
  if(!B.layer){B.layer=document.createElement('canvas');B.layer.width=W*2;B.layer.height=H*2}
  const c=B.layer.getContext('2d'),P=B.PAL[B.cfg.color];
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);
  B.body(c,P);B.pole(c,P);
};
})(window.BN);
