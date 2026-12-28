/* Quick play: join the open lobby room (created on demand); it starts when full or after the lobby timer. */
const G=require('./state'),{LOBBY}=require('./config'),{all}=require('./net'),{tick,start}=require('./match'),{join:sit}=require('./seat');
module.exports=function join(p){
  if(p.room)return;
  if(!G.open){
    const r=G.open={seats:Array(10).fill(null),phase:'lobby',secs:LOBBY};
    r.timer=setInterval(()=>tick(r),1000);
  }
  const r=G.open;
  if(r.seats.some(s=>s&&s.token===p.token))return; // one seat per wallet
  if(!sit(p,r))return;
  all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  if(r.seats.every(Boolean))start(r);
};
