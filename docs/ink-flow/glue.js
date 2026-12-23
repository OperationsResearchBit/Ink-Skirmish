/* Connects the ink to the game: uploads the page map as a small texture for the cloth shader (unit 1), runs
   the simulation during the reveal and result. The hand and unwarp (clicks) are in hand.js, the swirl and splashes in reveal.js. */
FLOW.mount=()=>{
  const F=FLOW;if(calm)return;
  const bytes=new Uint8Array(F.S*4),uk=gl.getUniformLocation(pr,'k'),tex=gl.createTexture();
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
  };
};
