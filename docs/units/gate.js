/* Army unlocks after a few finished matches, a reason to come back. Looks only. */
const ARMY_GAMES=3;
const gamesPlayed=()=>(typeof wallet==='object'&&wallet.stats&&wallet.stats.games)||0;
const armyOpen=()=>gamesPlayed()>=ARMY_GAMES||new URLSearchParams(location.search).has('tier');
const armyLeft=()=>Math.max(0,ARMY_GAMES-gamesPlayed());
