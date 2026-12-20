/* Banner header emblems, corner emblems, pole, loops and rings. */
(function(B){
const W=B.W;
B.pole=function(c,P){
  const E=B.cfg.emblem;
  c.fillStyle=P.t;
  c.save();c.translate(W/2,72);B.emblem(c,E,24);c.restore();
  for(const dx of [-80,80]){c.save();c.translate(W/2+dx,72);B.emblem(c,0,10);c.restore()}
  for(const x of [150,650]){c.save();c.translate(x,1024);B.emblem(c,E,15);c.restore()}
  c.fillStyle=P.t;for(let i=0;i<6;i++){const x=W*(i+.5)/6;c.fillRect(x-9,33,18,23)}
  c.lineCap='round';c.strokeStyle='#6b4a2b';c.lineWidth=14;c.beginPath();c.moveTo(10,26);c.lineTo(W-10,26);c.stroke();
  c.strokeStyle='#9a7048';c.lineWidth=4;c.beginPath();c.moveTo(14,23);c.lineTo(W-14,23);c.stroke();
  c.strokeStyle=c.fillStyle='#d9b46a';c.lineWidth=4;
  for(let i=0;i<6;i++){c.beginPath();c.arc(W*(i+.5)/6,34,11,0,7);c.stroke()}
  for(const x of [10,W-10]){c.beginPath();c.arc(x,26,9,0,7);c.fill()}
};
})(window.BN);
