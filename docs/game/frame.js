function frame(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  const wind=calm?0:$('wind').value/100;
  amp+=((state==='plan'||state==='radio'?wind*.25:wind)-amp)*.05;
  phase+=dt*(1.5+wind*4);
  const d=Math.min(devicePixelRatio,2),W=view.clientWidth,H=view.clientHeight;
  if(view.width!==W*d|0||view.height!==H*d|0){view.width=W*d;view.height=H*d;gl.viewport(0,0,view.width,view.height)}
  const s=Math.min(W/(Banner.W+100),H/(Banner.H+80)),ox=(W-Banner.W*s)/2,oy=(H-Banner.H*s)/2;
  if(state==='plan'&&(tutOn||strokes.length)&&now-(frame.p||0)>50){frame.p=now;refresh()}
  if(battle&&(state==='radio'||state==='done')&&now-battle.start<battle.step*4+500)refresh();
  if((state==='home'||state==='lobby')&&(!calm||tides.moving())&&now-(frame.t||0)>33){frame.t=now;tides.frame(now);dirty='paint'}
  if(dirty){
    if(dirty==='paint')paintFallback();
    gl.texImage2D(3553,0,6408,6408,5121,src);dirty=false;
  }
  FLOW.watch();FLOW.frame(dt,state==='radio'||state==='done');
  mesh(W,H,s,ox,oy);
  gl.clear(16384);gl.bufferData(34962,data,35048);gl.drawElements(4,idx.length,5123,0);
  requestAnimationFrame(frame);
}
