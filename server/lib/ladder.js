/* System: Gameplay. Quick-play ladder: team Elo, rated only when real players face each other. Server-side only. */
const G=require('./state');
const START=1000,K=32,FLOOR=100,PLACEMENT=5,HISTORY=20;
const TIERS=[[0,'Recruit'],[1100,'Field Captain'],[1250,'Commander'],[1400,'Marshal'],[1600,'Grand Strategist']];
const get=w=>w.ladder??={r:START,games:0,hist:[]};
function view(w){
  const l=get(w),i=TIERS.filter(t=>l.r>=t[0]).length-1,next=TIERS[i+1];
  return {r:l.r,games:l.games,tier:TIERS[i][1],next:next?next[1]:null,need:next?next[0]-l.r:0,provisional:l.games<PLACEMENT,hist:l.hist.slice(-5)};
}
// Player vs rooms only (never Play Now or invite rooms), with a different wallet on each side.
function eligible(r){
  const side=t=>r.seats.filter(s=>s&&!s.bot&&s.team===t).map(s=>s.token);
  const a=side(0),b=side(1);
  return !!r.pvp&&!r.code&&a.length>0&&b.length>0&&!a.some(t=>b.includes(t));
}
// Returns one result line per human player. Call once per match, before the results are sent.
function settle(r,score){
  const out=new Map(),humans=r.seats.filter(s=>!s.bot);
  if(!r.rated){for(const p of humans)out.set(p,r.code?'':'Ladder rating unchanged: '+(r.pvp?'no real opponent':'Play Now is unranked'));return out}
  const of=p=>get(G.wallets[p.token]);
  const avg=[0,1].map(t=>{const s=humans.filter(p=>p.team===t);return s.reduce((n,p)=>n+of(p).r,0)/s.length}); // before any change
  for(const p of humans){
    const l=of(p),a=score[p.team],b=score[1-p.team],sent=Object.keys(p.orders).length>0;
    const got=!sent?0:a>b?1:a===b?.5:0; // no order sent counts as a loss
    const expect=1/(1+10**((avg[1-p.team]-l.r)/400)),from=l.r;
    l.r=Math.max(FLOOR,l.r+Math.round(K*(got-expect)));l.games++;
    l.hist.push({at:Date.now(),from,to:l.r,a,b,opp:Math.round(avg[1-p.team])});l.hist.splice(0,l.hist.length-HISTORY);
    const v=view(G.wallets[p.token]),d=l.r-from;
    out.set(p,`Ladder: ${v.tier} ${from} → ${l.r} (${d<0?'':'+'}${d})`+(!sent?' · no order sent':v.next?` · ${v.need} to ${v.next}`:''));
  }
  return out;
}
module.exports={view,eligible,settle,TIERS};
