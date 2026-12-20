/* 5v5 mode: friends share a room code, pick teams, and the host starts. */
const G=require('./state'),{NAMES}=require('./config'),{send}=require('./net'),{tick,start}=require('./match');
function roster(r){
  r.seats.forEach(s=>s&&send(s,{t:'room',code:r.code,you:s.name,host:s===r.host,team:s.team,seats:r.seats.map(x=>x&&x.name)}));
}
function seat(p,r,team){
  const free=t=>r.seats.findIndex((s,n)=>!s&&(n<5?0:1)===t);
  let i=free(team);if(i<0)i=free(1-team);
  if(i<0)return false;
  Object.assign(p,{room:r,team:i<5?0:1,name:NAMES[i],orders:{},ready:false});
  r.seats[i]=p;return true;
}
function joinRoom(p,code){
  if(p.room||typeof code!=='string'||!/^[A-Z0-9]{5,8}$/.test(code))return;
  let r=G.rooms.get(code);
  if(!r)G.rooms.set(code,r={code,seats:Array(10).fill(null),phase:'lobby',host:p});
  const size=t=>r.seats.filter(s=>s&&s.team===t).length;
  if(!seat(p,r,size(0)<=size(1)?0:1))return send(p,{t:'full'});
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
