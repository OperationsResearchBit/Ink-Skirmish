/* System: Strategy. A veteran dot with permission asks for an ability when it reports an attack (EAS-024).
   One per dot per battle. A dot asks only when the player picked no ability, so a pick is never replaced; level locks apply.
   The ability rides on the defense line, so there is nothing to grant without one. */
const {VETERAN,LEVEL,level}=require('./data');
module.exports=function request(seat,seats,wallets,near){
  const k=near?.near,w=wallets[seat.token],d=w?.dots?.[k],{atk,def}=seat.orders;
  if(!d?.ask||d.xp<VETERAN||!def)return null;
  const has=c=>level(w.xp)>=LEVEL[c];
  if(seat.cmd)return null; // the commander's pick stands
  const cmd=k==='def'?(atk?.i===def.i&&has('rally')?'rally':'guard'):has('splash')?'splash':null;
  return cmd&&{k,cmd};
};
