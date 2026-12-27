/* System: Strategy. Counting synergies and choosing the active one. */
const {SYNERGIES,NUDGE,FIGHT,REVEAL}=require('./data');
const detect=require('./detect'),{fixDots}=require('./traits');
/* Each synergy counts once per match. Returns what was newly discovered or mastered, for the card. */
function synergies(dots,p,seats,lesson){
  const hit=detect(p,seats);
  dots.synergies??={};
  return Object.entries(hit).flatMap(([id,partner])=>{
    const [title,goal]=SYNERGIES[id],s=dots.synergies[id]??={n:0};
    s.goal=goal;s.title=s.n+1>=REVEAL?title:'???';
    if(s.n>=goal)return[];
    s.n++;s.partner=partner;
    lesson[NUDGE[id]]??=.25; // never stacks on a lesson already learned this match
    return s.n===1||s.n===REVEAL||s.n===goal?[{title:s.title,partner,n:s.n,goal}]:[];
  });
}
/* One synergy is active: the player's pick, else the most practised. No veteran status is needed. */
const active=dots=>{
  const got=dots?.synergies||{},has=id=>Object.hasOwn(SYNERGIES,id)&&got[id]?.n>0;
  return has(dots?.active)?dots.active:FIGHT.filter(has).sort((a,b)=>got[b].n-got[a].n)[0];
};
function choose(w,id){
  const d=fixDots(w);
  if(!Object.hasOwn(SYNERGIES,id)||!(d.synergies?.[id]?.n>0))return false;
  d.active=id;return true;
}
module.exports={synergies,active,choose};
