/* Quick play: join one lobby; a short cap prevents stale server settings stranding solo players. */
const G=require('./state'),{LOBBY}=require('./config'),{all}=require('./net'),{tick,start}=require('./match'),{join:sit}=require('./seat');
const WAIT=Math.max(1,Math.min(8,LOBBY||8)); // Quick Play fills with bots within 8 seconds, even if Render retains LOBBY=40.
module.exports=function join(p){
  if(p.room)return;
  if(!G.open){
    const r=G.open={seats:Array(10).fill(null),phase:'lobby',secs:WAIT};
    r.timer=setInterval(()=>tick(r),1000);
  }
  const r=G.open;
  if(r.seats.some(s=>s&&s.token===p.token))return; // one seat per wallet
  if(!sit(p,r))return;
  all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  if(r.seats.every(Boolean))start(r);
};
