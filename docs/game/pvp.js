/* System: UI. Player vs (EAS-015): which public queue a match joins, and its place on the home sheet. */
let ranked=false;
(()=>{
  if(FIVE)return; // the 5v5 page joins invite rooms, which are never rated
  const base=play;
  play=()=>{if(state==='home')ranked=false;base()}; // "Play again" keeps the queue you were in
  window.playRanked=()=>{ranked=true;base()};
  Mode.join=()=>ranked?{mode:'pvp'}:{};
})();
