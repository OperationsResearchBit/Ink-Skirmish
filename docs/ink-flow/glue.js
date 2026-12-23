/* Connects the ink to the game: uploads the page map as a small texture for the cloth shader (unit 1), runs
   the simulation during the reveal and result. The hand and unwarp (clicks) are in hand.js, the swirl and splashes in reveal.js. */
FLOW.mount=()=>{
  const F=FLOW;if(calm)return;
  const bytes=new Uint8Array(F.S*4),uk=gl.getUniformLocation(pr,'k'),tex=gl.createTexture();
  const [uw,ut,ud]=['w','t','d'].map(n=>gl.getUniformLocation(pr,n));
  // The river's mask (see drawRiver in game/fallback.js) fades out at the edges and under the bridge.
  const near=(x,y)=>Math.min(...RIVER.slice(1).map(([bx,by],i)=>{const [ax,ay]=RIVER[i],dx=bx-ax,dy=by-ay,
    f=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-f*dx,y-ay-f*dy)}));
  const ramp=(a,b,n)=>Math.max(0,Math.min(1,(n-a)/(b-a)));
  for(let j=0,k=0;j<F.NY;j++)for(let i=0;i<F.NX;i++,k++){
    const x=(i+.5)/F.NX*Banner.W-Banner.X,y=(j+.5)/F.NY*Banner.H-Banner.Y;
    bytes.set([128,128,255*(1-ramp(20,45,near(x,y)))*ramp(75,110,Math.hypot(x-360,y-495)),255],k*4);
  }
  gl.uniform1f(gl.getUniformLocation(pr,'a'),Banner.H/Banner.W);
  let drop=[0,0,-1e9]; // last tap on the battle map: x, y, time
  view.addEventListener('pointerdown',e=>{
    if(state!=='radio')return;
    const p=pick(e);if(p&&inside(p,30,245,660,500))drop=[(p[0]+Banner.X)/Banner.W,(p[1]+Banner.Y)/Banner.H,performance.now()];
  });
  gl.activeTexture(33985);gl.bindTexture(3553,tex);
  for(const k of [10242,10243])gl.texParameteri(3553,k,33071);
  for(const k of [10240,10241])gl.texParameteri(3553,k,9729);
  gl.texImage2D(3553,0,6408,F.NX,F.NY,0,6408,5121,bytes);gl.activeTexture(33984);
  gl.uniform1i(gl.getUniformLocation(pr,'m'),1);
  let was=false; // finger smearing is off: it warped the results text
  F.frame=(dt,on)=>{
    if(!on&&was){F.dx.fill(0);F.dy.fill(0);F.u.fill(0);F.v.fill(0);F.awake=false}
    was=on;
    if(F.awake){
      F.step(dt);
      for(let k=0;k<F.S;k++){bytes[k*4]=(F.dx[k]/.9+.5)*255;bytes[k*4+1]=(F.dy[k]/.9+.5)*255;bytes[k*4+3]=255}
      gl.activeTexture(33985);gl.texImage2D(3553,0,6408,F.NX,F.NY,0,6408,5121,bytes);gl.activeTexture(33984);
    }
    gl.uniform1f(uk,F.awake?1:0);
    const now=performance.now();
    // Water moves while planning and in battle. It stays still on the result screen, where it would bend the card.
    gl.uniform1f(uw,state==='plan'||state==='radio'?1:0);
    gl.uniform1f(ut,now/1000%(Math.PI*20)); // wraps without a jump: all speeds are whole numbers
    gl.uniform3f(ud,drop[0],drop[1],Math.min(9,(now-drop[2])/1000));
  };
};
