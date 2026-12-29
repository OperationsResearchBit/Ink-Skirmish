/* System: presentation. Post-capture win, loss and retreat poses. */
function behaviorResult(o,m,t,step,foes,known,atk,clamp){
if(o.stop!==undefined){m.f=o.stop-.12*(calm?1:clamp((t-known)/500));m.say=battle.took[o.team][o.i]?'Go on!':'Fall back!';m.squat=.86;m.tilt=.14;crumple(m,t-known);return m} // disengage
  const won=atk?battle.took[o.team][o.i]:!battle.took[1-o.team][o.i]&&foes>0,lost=atk?!won:battle.took[1-o.team][o.i];
  m.say='';m.squat=1;
  if(won){m.say=o.vet?'★★':'★';if(!calm&&t<known+1500)m.dy=-Math.abs(Math.sin((t-known)/150))*(o.vet?18:10)}
  else if(lost){m.say='…';m.squat=.84;m.tilt=.14}
  if(lost)crumple(m,t-known);
  const age=t-known,dir=o.team===side?1:-1; // the shove: toward your edge is +1
  if(!atk&&lost){
    const k=calm?1:clamp(age/220);m.dy+=dir*22*(1-(1-k)**3); // knocked back, and stays there
    if(!calm&&age<420)m.hit=age/420;
  }
  if(atk&&won&&!calm&&age<420)m.dy-=dir*26*Math.sin(Math.PI*age/420); // the winner drives in and recoils
  return m;
  return m;
}
