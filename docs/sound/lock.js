/* Sound: muted thud for the three seals, and a soft low swell when orders lock (EAS-032). */
(function(S){
S.thud=function(){
  if(!S.ready())return;
  const t=S.ac.currentTime;
  S.tone(130,t,0.11,'sine',0.3,55);S.burst(t,0.07,350,0.22,'lowpass');
};
S.swell=function(){
  if(!S.ready())return;
  const ac=S.ac,t=ac.currentTime;
  for(const [f,v] of [[98,0.16],[147,0.08]]){
    const o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+0.45);g.gain.linearRampToValueAtTime(0,t+1.1);
    o.connect(g);g.connect(S.master);o.start(t);o.stop(t+1.15);
  }
};
// Orders lock when the march message arrives. msgs.js loads later, so hook it once the page is ready.
addEventListener('DOMContentLoaded',()=>{const take=handle;handle=m=>{if(m.t==='march')S.swell();take(m)}});
})(window.SND);
