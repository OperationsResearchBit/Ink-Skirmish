/* System: UI presentation. Composite the wet stroke above the battlefield. */
INK.liveRender=(cv,c,ink,t,tip,clear)=>{
  const box=view.getBoundingClientRect(),d=Math.min(devicePixelRatio,2),W=box.width,H=box.height;
  if(cv.width!==(W*d|0)||cv.height!==(H*d|0)){cv.width=W*d;cv.height=H*d}
  Object.assign(cv.style,{left:box.left+'px',top:box.top+'px',width:W+'px',height:H+'px'});
  const {s,ox,oy,sy=s}=fit(W,H);
  clear();c.setTransform(d*s,0,0,d*sy,d*(ox+Banner.X*s),d*(oy+Banner.Y*sy));
  c.save();c.beginPath();c.rect(30,245,660,500);c.clip();
  c.drawImage(ink.canvas,30,245,660,500);paintStroke(c,tip(t),Banner.skin());c.restore();
  if(pen===t)markerHand(c,...t.at(-1),t.k==='atk'?'#d92d20':'#2f5bea');
};
