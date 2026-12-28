/* End of a match: pay each human player, update stats, daily first-win bonus, send the result. */
const G=require('./state'),{send}=require('./net'),{fix,pub,award}=require('./wallet'),{outcome}=require('./rules'),{record}=require('./dots'),ladder=require('./ladder');
module.exports=function finish(r,score){
  if(r.finished)return; // a match is only ever recorded once
  r.finished=true;
  const ranked=ladder.settle(r,score);
  for(const p of r.seats.filter(s=>!s.bot)){
    const a=score[p.team],b=score[1-p.team];
    const [word,c,x]=outcome(a,b);
    const sent=Object.keys(p.orders).length>0,w=G.wallets[p.token];
    fix(w);let earned=[];
    let bonus=0,found2=[];const today=new Date().toISOString().slice(0,10);
    if(sent){found2=record(w,p,r.seats,r.loot);w.coins+=c;w.xp+=x;w.stats.games++;if(a>b){w.stats.wins++;if(w.daily!==today){w.daily=today;bonus=25;w.coins+=bonus}}const found=(r.loot||[]).filter(l=>l.p===p).reduce((n,l)=>n+l.xp,0);if(found){w.xp+=found;send(p,{t:'radio',line:`HQ: “Cabin found: +${found} XP.”`})}earned=award(w)}
    send(p,{t:'end',title:`${word}: ${a} taken, ${b} lost`,c:sent?c:0,x:sent?x:0,bonus,line:ranked.get(p),...pub(w),earned,found:found2});
    p.room=null;
  }
  G.save(r.seats.filter(s=>!s.bot).map(s=>s.token));
};
