/* Sound: a soft wet brush drag while drawing. */
(function(S){
S.inkStart=function(){
  if(!S.ready()||S.pen)return;
  const ac=S.ac,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=S.noise;s.loop=true;f.type='lowpass';f.frequency.value=700;f.Q.value=.8;
  g.gain.value=0;s.connect(f);f.connect(g);g.connect(S.master);s.start();
  S.pen={s,f,g};
};
S.ink=function(dist){
  const pen=S.pen;if(!pen)return;
  const t=S.ac.currentTime;
  pen.g.gain.setTargetAtTime(Math.min(0.5,dist*0.035),t,0.04);
  pen.f.frequency.setTargetAtTime(450+Math.min(dist,30)*40,t,0.04);
};
S.inkEnd=function(){
  if(!S.pen)return;
  const p=S.pen;S.pen=null;
  p.g.gain.setTargetAtTime(0,S.ac.currentTime,0.03);
  setTimeout(()=>{try{p.s.stop()}catch(e){}},200);
};
})(window.SND);
