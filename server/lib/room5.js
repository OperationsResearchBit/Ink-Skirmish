/* 5v5 mode: friends share a room code, pick teams, and the host starts. */
const G=require('./state'),{send}=require('./net'),{tick,start}=require('./match'),{seat,join}=require('./seat');
function roster(r){
  r.seats.forEach(s=>s&&send(s,{t:'room',code:r.code,you:s.name,host:s===r.host,team:s.team,seats:r.seats.map(x=>x&&x.name)}));
}
function joinRoom(p,code){
  if(p.room||typeof code!=='string'||!/^[A-Z0-9]{5,8}$/.test(code))return;
  let r=G.rooms.get(code);
  if(!r)G.rooms.set(code,r={code,seats:Array(10).fill(null),phase:'lobby',host:p});
  if(!join(p,r))return send(p,{t:'full'});
  roster(r);
}
function swap(p){
  const r=p.room;
  if(!r||!r.code||r.phase!=='lobby')return;
  if(!r.seats.some((s,n)=>!s&&(n<5?0:1)!==p.team))return;
  r.seats[r.seats.indexOf(p)]=null;seat(p,r,1-p.team);roster(r);
}
function begin(p){
  const r=p.room;
  if(!r||!r.code||r.phase!=='lobby'||r.host!==p)return;
  G.rooms.delete(r.code);start(r);
  r.timer=setInterval(()=>tick(r),1000);
}
module.exports={roster,joinRoom,swap,begin};
