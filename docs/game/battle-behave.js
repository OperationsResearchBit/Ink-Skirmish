/* System: Presentation. battle drawing, part 3 of 7. */
/* How a dot carries out its order. It runs at open ground, creeps up on a defended spot, then reacts to the result. */
function behave(o,t,step){
  const m={f:1,dx:0,dy:0,tilt:0,squat:1,say:'',moving:false},atk=o.k==='atk';
  const foes=battle.orders.filter(e=>e.team!==o.team&&e.i===o.i&&e.k===(atk?'def':'atk')).length;
  const clamp=v=>Math.max(0,Math.min(1,v)),known=step*(o.i+1);
  behaviorApproach(o,m,t,step,foes,known,atk,clamp);
  if(atk&&!calm)m.f=Math.max(m.f,Math.min(.35,o.stop??1)); // carry on from where the march ended
  if(!atk)m.dx+=((o.side??1)-1)*55*clamp(t/step); // guards take post on the side they guard
  if(calm){m.f=o.stop??1;m.moving=false}
  behaviorDuel(o,m,t,step,known,atk,clamp);
  if(t<known)return m;
  return behaviorResult(o,m,t,step,foes,known,atk,clamp);
}