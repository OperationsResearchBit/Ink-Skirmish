/* Sound: marching thumps, then one clash per spot, timed to the server's radio lines. */
(function(S){
// The dots cheer: a few tiny high voices going "woo" then "hoo".
S.cheer=function(t){
  [1,1.19,1.5].forEach((p,i)=>{const at=t+i*0.035;
    S.tone(520*p,at,0.16,'sine',0.13,900*p);
    S.tone(880*p,at+0.17,0.28,'sine',0.15,1480*p);
    S.tone(1760*p,at+0.17,0.22,'triangle',0.035,2960*p);
  });
};
S.battle=function(m,side){
  if(!S.ready())return;
  const t0=S.ac.currentTime+0.05,step=m.step/1000,tone=S.tone,burst=S.burst;
  for(let i=0;i<6;i++)tone(80,t0+(i*step)/6,0.14,'triangle',0.35,50);
  for(let i=0;i<3;i++){
    const t=t0+step*(i+1),mine=m.took[side][i],theirs=m.took[1-side][i];
    if(mine){burst(t,0.35,1400,0.5);tone(660,t+0.05,0.3,'triangle',0.2);tone(880,t+0.15,0.3,'triangle',0.2);S.cheer(t+0.12)}
    else if(theirs){burst(t,0.35,900,0.5);tone(330,t+0.05,0.35,'triangle',0.22,200)}
    else tone(110,t,0.2,'triangle',0.3,70);
  }
};
})(window.SND);
