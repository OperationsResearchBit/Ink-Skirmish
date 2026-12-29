/* System: ink-flow. Advance water simulation texture and shader uniforms. */
FLOW.animate=(F,dt,on,bytes,gl,uw,ut,ud,uk,drop,was)=>{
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
  return was;
};
