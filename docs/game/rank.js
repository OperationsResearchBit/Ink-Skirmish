/* System: UI. Competitive ladder rating text, kept apart from the XP-based painter tiers. The server does all the maths. */
function rankText(){
  const k=!FIVE&&wallet&&wallet.rank; // invite rooms are never rated
  return k?`Ladder rating: ${k.tier} ${k.r}`+(k.provisional?' (provisional)':k.next?` · ${k.need} to ${k.next}`:''):'';
}
(()=>{
  if(FIVE)return;
  const lobby=Mode.lobby;
  Mode.lobby=function(){return lobby()+box(30,600,660,110,'',rankText()+'\nTeams fill by headcount, not skill.\n'+(ranked?'Rated only if a person joins the other team.\nBots only on the other side: unrated.':'Play Now is unranked.'),21,'line-height:32px')};
})();
