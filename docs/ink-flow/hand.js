/* The player's hand: dragging on the result screen pushes the ink; Esc lets it settle. Also keeps clicks landing
   on the button that has drifted under them. */
FLOW.hand=()=>{
  const F=FLOW;let last=null;
  const uv=e=>{F.skip=true;const p=pick(e);F.skip=false;return p&&[(p[0]+Banner.X)/Banner.W,(p[1]+Banner.Y)/Banner.H,e.timeStamp]};
  view.addEventListener('pointerdown',e=>{last=state==='done'?uv(e):null});
  view.addEventListener('pointermove',e=>{
    if(!last||!(e.buttons&1))return;const c=uv(e);if(!c){last=null;return}
    const dt=Math.max(.008,(c[2]-last[2])/1000);
    F.splat(last[0],last[1],c[0],c[1],Math.max(-2,Math.min(2,(c[0]-last[0])/dt))*.55,Math.max(-2,Math.min(2,(c[1]-last[1])/dt))*.55);last=c;
  });
  addEventListener('pointerup',()=>last=null);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&F.awake)F.settle=true});
};
// Sheet point -> where the page really is under it, so taps still hit the button that has drifted there.
FLOW.unwarp=p=>{
  if(!p||FLOW.skip||!FLOW.awake)return p;
  const x=(p[0]+Banner.X)/Banner.W,y=(p[1]+Banner.Y)/Banner.H;
  return [p[0]+FLOW.samp(FLOW.dx,x,y)*Banner.W,p[1]+FLOW.samp(FLOW.dy,x,y)*Banner.H];
};
FLOW.kick=()=>{FLOW.splat(.2,.25,.8,.3,.9,.2,.08);FLOW.splat(.8,.4,.2,.45,-.8,.2,.08)};
