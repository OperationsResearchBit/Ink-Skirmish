/* Public Sound API. Options > Play button #mute toggles it. Pieces: core, pen, fx, battle.
   Sound.unlock() resumes audio after a tap. Sound.tap/inkStart/ink(dist)/inkEnd/plan/battle(m,side)/radio/result(title). */
(function(S,root){
const Sound=root.Sound={
  unlock(){if(S.boot()&&S.ac.state!=='running')S.ac.resume().catch(()=>{})},
  state:()=>(S.ac?S.ac.state:'none'),
  tap:S.tap,inkStart:S.inkStart,ink:S.ink,inkEnd:S.inkEnd,plan:S.plan,battle:S.battle,radio:S.radio,result:S.result,
  setMuted(v){
    S.muted=!!v;
    try{localStorage.setItem('inkMuted',S.muted?'1':'0')}catch(e){}
    if(S.master)S.master.gain.value=S.muted?0:0.35;
    if(S.muted&&S.pen)Sound.inkEnd();
  },
  isMuted:()=>S.muted,
};
['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>root.addEventListener(ev,Sound.unlock,{passive:true,capture:true}));
const btn=root.document.getElementById('mute');
if(btn){
  const show=()=>{btn.textContent='Sound: '+(S.muted?'off':'on');btn.setAttribute('aria-pressed',String(!S.muted))};
  btn.onclick=()=>{Sound.setMuted(!S.muted);show();if(!S.muted)Sound.tap()};
  show();
}
})(window.SND,window);
