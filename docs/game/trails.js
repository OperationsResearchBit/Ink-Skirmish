/* System: Presentation. trails drawing, part 1 of 12. */
/* VS ink: every mover leaves a wet trail in its team colour that bleeds into the paper; a taken spot bleeds outward. */
const BLEED=['217,45,32','47,91,234'];
function pool(x,y,r,k,a){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,`rgba(${BLEED[k]},${a})`);g.addColorStop(.55,`rgba(${BLEED[k]},${a*.5})`);g.addColorStop(1,`rgba(${BLEED[k]},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
}
function inkTrails(t,step){
  const f=calm?1:Math.min(1,t/step),w=.12*(.5+.5*f);
  pool(30,495,330,0,w);pool(690,495,330,1,w); // the banner's red and blue washes
  battle.orders.forEach((o,n)=>{
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275];
    const path=pathOf(o);
    if(o.k==='atk')for(let u=0;u<=Math.min(f,o.stop??1);u+=.03){const [x,y]=along(path,u);pool(x+Math.sin(u*40+n)*5,y+Math.cos(u*33+n)*5,14+u*8,o.team,.1)}
    else pool(spot.x+(n%5-2)*16,spot.y+(ours?74:-28),10+f*26,o.team,.24);
  });
}
/* A path fades once its spot is decided, so the fight still being told stands out. The followed squad stays bright. */
function pathFade(o,t,step){
  if(o.k===battle.sel&&isMine(o))return 1;
  return Math.max(.18,1-Math.max(0,t-step*(o.i+1))/1500);
}
