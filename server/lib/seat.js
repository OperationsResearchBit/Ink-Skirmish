/* Seat picking shared by quick play and 5v5: seats 0-4 are team 0, 5-9 team 1; new players join the smaller team. */
const {NAMES}=require('./config');
const free=(r,t)=>r.seats.findIndex((s,n)=>!s&&(n<5?0:1)===t);
const size=(r,t)=>r.seats.filter(s=>s&&s.team===t).length;
function seat(p,r,team){ // wanted team first, the other team if it is full; false when the room is full
  let i=free(r,team);if(i<0)i=free(r,1-team);
  if(i<0)return false;
  Object.assign(p,{room:r,team:i<5?0:1,name:NAMES[i],orders:{},ready:false});
  r.seats[i]=p;return true;
}
const join=(p,r)=>seat(p,r,size(r,0)<=size(r,1)?0:1);
module.exports={seat,join};
