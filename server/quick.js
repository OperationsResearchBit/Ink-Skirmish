/* Quick play: join the open lobby room (created on demand); it starts when full or after the lobby timer. */
const G=require('./state'),{LOBBY,NAMES}=require('./config'),{all}=require('./net'),{tick,start}=require('./match');
module.exports=function join(p){
  if(p.room)return;
  if(!G.open){
    const r=G.open={seats:Array(10).fill(null),phase:'lobby',secs:LOBBY};
    r.timer=setInterval(()=>tick(r),1000);
  }
  const r=G.open,size=t=>r.seats.filter(s=>s&&s.team===t).length;
  const team=size(0)<=size(1)?0:1;
  const i=r.seats.findIndex((s,n)=>!s&&(n<5?0:1)===team);
  Object.assign(p,{room:r,team,name:NAMES[i],orders:{},ready:false});
  r.seats[i]=p;
  all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  if(r.seats.every(Boolean))start(r);
};
