/* Public queues: Play Now (casual, never rated) and Player vs (rated when real players meet). Bots fill empty seats. */
const G=require('./state'),{LOBBY}=require('./config'),{all}=require('./net'),{tick,start}=require('./match'),{join:sit}=require('./seat');
const cap=n=>Math.max(1,Math.min(n,LOBBY||n)); // bots fill in even if Render retains LOBBY=40
module.exports=function join(p,pvp=false){
  if(p.room)return;
  const key=pvp?'ranked':'open';
  if(!G[key]){
    const r=G[key]={seats:Array(10).fill(null),phase:'lobby',secs:cap(pvp?20:8),pvp}; // Player vs waits longer for people
    r.timer=setInterval(()=>tick(r),1000);
  }
  const r=G[key];
  if(r.seats.some(s=>s&&s.token===p.token))return; // one seat per wallet
  if(!sit(p,r))return;
  all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  if(r.seats.every(Boolean))start(r);
};
