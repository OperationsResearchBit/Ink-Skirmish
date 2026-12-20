/* Sound: the pen scratch while drawing. */
(function(S){
S.inkStart=function(){
  if(!S.ready()||S.pen)return;
  const ac=S.ac,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=S.noise;s.loop=true;f.type='bandpass';f.frequency.value=1500;f.Q.value=1;
  g.gain.value=0;s.connect(f);f.connect(g);g.connect(S.master);s.start();
  S.pen={s,f,g};
};
S.ink=function(dist){
  const pen=S.pen;if(!pen)return;
  const t=S.ac.currentTime;
  pen.g.gain.setTargetAtTime(Math.min(0.45,dist*0.03),t,0.04);
  pen.f.frequency.setTargetAtTime(1200+Math.min(dist,30)*60,t,0.04);
};
S.inkEnd=function(){
  if(!S.pen)return;
  const p=S.pen;S.pen=null;
  p.g.gain.setTargetAtTime(0,S.ac.currentTime,0.03);
  setTimeout(()=>{try{p.s.stop()}catch(e){}},200);
};
})(window.SND);
