/* Sound: tap, plan whoosh, radio chirp, result jingle. */
(function(S){
S.tap=function(){if(S.ready())S.tone(520,S.ac.currentTime,0.08,'sine',0.25,380)};
S.plan=function(){if(!S.ready())return;const t=S.ac.currentTime;S.burst(t,0.5,900,0.25,'bandpass');S.tone(392,t+0.05,0.25,'sine',0.12)};
S.halt=function(){if(!S.ready())return;const t=S.ac.currentTime;S.tone(160,t,0.16,'triangle',0.3,70);S.burst(t,0.12,500,0.3,'lowpass')};
S.through=function(){if(!S.ready())return;const t=S.ac.currentTime;S.tone(440,t,0.12,'triangle',0.22,660);S.tone(660,t+0.1,0.2,'triangle',0.22,990)};
S.radio=function(){
  if(!S.ready())return;
  const t=S.ac.currentTime;
  S.tone(1500,t,0.05,'square',0.07);S.tone(1100,t+0.08,0.05,'square',0.07);S.burst(t,0.12,3000,0.1,'bandpass');
};
S.result=function(title){
  if(!S.ready())return;
  if(/^Victory/.test(title))S.arp([523,659,784,1047],0.12,'triangle',0.25);
  else if(/^Stalemate/.test(title))S.arp([440,440],0.2,'triangle',0.22);
  else S.arp([392,330,262],0.18,'triangle',0.22);
};
})(window.SND);
