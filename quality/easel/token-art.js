/* System: Presentation. Wooden unit token drawing (EAS-029 proposal). One token per dot. */
(()=>{
const FIG={
  spear:'M-6-9a4 4 0 1 0 1 0M-5-4l2 10-6 11M-3 6l7 11M-12 4L16-14M16-14l-6 1M16-14l-3 6',
  bow:'M-5-10a4 4 0 1 0 1 0M-4-5v11l-5 11M-4 6l6 11M-4-1h15M6-16q14 15 0 30M6-16v30',
  rider:'M-15 2q8-8 20-3l6-10 6 5-6 3-2 11M-12 2l-3 14M-4 4l2 12M9 6l3 10M-3-15a4 4 0 1 0 1 0M-3-9v9',
  captain:'M-10 3q-2-16 11-16t11 14l-5 1v10H-6v-8l-4-1M-9-10q10-12 22 0'
};
window.TOKEN_ART=(c,x,y,kind,team)=>{
  c.save();c.translate(x,y);c.lineCap=c.lineJoin='round';
  const disc=(r,f,dy=0)=>{c.fillStyle=f;c.beginPath();c.arc(0,dy,r,0,7);c.fill()};
  disc(30,'rgba(43,26,16,.35)',4);disc(30,team);disc(26,'#8a5d34');disc(23,'#d7a96b');
  c.strokeStyle='#3b2413';c.lineWidth=2.6;c.stroke(new Path2D(FIG[kind]||FIG.captain));c.restore();
};
})();
