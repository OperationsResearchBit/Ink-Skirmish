/* Army unlocks after a few finished matches, a reason to come back. Looks only. */
const ARMY_GAMES=3;
const gamesPlayed=()=>(typeof wallet==='object'&&wallet.stats&&wallet.stats.games)||0;
const armyOpen=()=>gamesPlayed()>=ARMY_GAMES||new URLSearchParams(location.search).has('tier');
const armyLeft=()=>Math.max(0,ARMY_GAMES-gamesPlayed());
/* Painters are unlockables bought with coins; offline, all are open. */
const owns=i=>!wallet.shop||!wallet.owned||!wallet.owned.cast||wallet.owned.cast.includes(i);
const cost=i=>(wallet.shop&&wallet.shop.cast&&wallet.shop.cast[i]||[0,0]);
