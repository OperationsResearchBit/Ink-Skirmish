/* Where the sheet sits on screen. Menus show the whole banner; battles zoom in on the paper (736 x 875) to use the screen. */
function fit(W,H){
  if(state==='home'||state==='lobby'){const s=Math.min(W/(Banner.W+40),H/(Banner.H+24));return{s,ox:(W-Banner.W*s)/2,oy:(H-Banner.H*s)/2}}
  // just the battlefield, between the HUD bars; upright phones trim the side edges
  const top=82,bottom=96,room=H-top-bottom,tall=H>W,s=Math.min(W/(tall?600:664),room/504)*(tall?window.inkZoom||1.15:1), // phones start zoomed, the slider in Reports changes it; drawing follows because it reads the mesh
    sy=s; // never stretched
  return{s,sy,ox:W/2-(Banner.X+360)*s,oy:(top+H-bottom)/2-(Banner.Y+495)*sy};
}
function frame(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  Playback.tick(now);
  const wind=calm?0:$('wind').value/100;
  amp=0; // the scroll hangs flat on the desk
  phase+=dt*(1.5+wind*4);
  const d=Math.min(devicePixelRatio,2),W=view.clientWidth,H=view.clientHeight;
  if(view.width!==W*d|0||view.height!==H*d|0){view.width=W*d;view.height=H*d;gl.viewport(0,0,view.width,view.height)}
  const {s,ox,oy,sy=s}=fit(W,H);
  if(state==='plan'&&!pen&&(tutOn||strokes.length)&&now-(frame.p||0)>50){frame.p=now;refresh()}
  if(battle&&(state==='radio'||state==='done')){ // full speed while units move, then slower while the ink soaks in
    const t=battle.clock,end=battle.step*4;if(!Playback.paused&&t<end+500||(t<end+7000&&now-(frame.s||0)>100)){frame.s=now;refresh()}
  }
  if((state==='home'||state==='lobby')&&(!calm||tides.moving())&&now-(frame.t||0)>33){frame.t=now;tides.frame(now);dirty='paint'}
  if(battleMarch&&!calm&&!location.search.includes('march=0'))refresh();
  if(dirty&&!Live.fresh()){
    if(dirty==='paint')paintFallback();
    gl.texImage2D(3553,0,6408,6408,5121,src);dirty=false;
  }
  Live.tick(now);
  FLOW.watch();FLOW.frame(dt,state==='radio'||state==='done');
  mesh(W,H,s,ox,oy,sy);
  gl.clear(16384);gl.bufferData(34962,data,35048);gl.drawElements(4,idx.length,5123,0);
  requestAnimationFrame(frame);
}
