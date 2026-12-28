/* System: UI. Shows the quick-play ladder rank on the home and matchmaking screens. The server does all the maths. */
(()=>{
  const text=()=>{const k=wallet&&wallet.rank;return k?`Ladder: ${k.tier} ${k.r}`+(k.provisional?' (provisional)':k.next?` · ${k.need} to ${k.next}`:''):''};
  if(FIVE)return; // invite rooms are never ranked
  const home=homeExtra;
  homeExtra=function(){return home()+box(20,871,680,24,'',text(),17)};
  const lobby=Mode.lobby;
  Mode.lobby=function(){return lobby()+box(30,600,660,80,'',text()+'\nRanked only against real players',22,'line-height:32px')};
})();
