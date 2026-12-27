/* System: Presentation. battle drawing, part 3 of 7. */
/* How a dot carries out its order. It runs at open ground, creeps up on a defended spot, then reacts to the result. */
function behave(o,t,step){
  const m={f:1,dx:0,dy:0,tilt:0,squat:1,say:'',moving:false},atk=o.k==='atk';
  const foes=battle.orders.filter(e=>e.team!==o.team&&e.i===o.i&&e.k===(atk?'def':'atk')).length;
  const clamp=v=>Math.max(0,Math.min(1,v)),known=step*(o.i+1);
  if(atk){
    const end=o.stop??1,a=clamp((t-step*.1)/(step*(o.style==='charge'?.3:o.style==='sneak'?.8:foes&&o.stop===undefined?.45:.6)));
    if(o.style==='sneak')m.squat=.84;
    if(foes&&o.stop===undefined){ // cautious: advance, stop and peek, then dash
      const dash=clamp((t-step*.72)/(step*.2));m.f=.68*slide(a)+.32*slide(dash);
      if(a>=1&&!dash){m.say='?';m.squat=.86;m.dx=Math.sin(t/130)*4}
      m.moving=(a>0&&a<1)||(dash>0&&dash<1);
    }else{m.f=end*slide(Math.min(1,a/(end||1)));m.moving=a>0&&m.f<end;if(o.stop!==undefined&&a>=end){m.say='!';m.tilt=-.22;m.squat=.9}}
  }else if(foes&&t<known){m.squat=t>step*.5?.9:1;const near=battle.orders.filter(e=>e.team!==o.team&&e.i===o.i&&e.k==='atk'),met=near.some(e=>e.side===o.side);
    if(t>step*.5&&t<step){m.say=met?'Halt!':'Over there!';if(!met&&near[0])m.tilt=.22*Math.sign((near[0].side??1)-(o.side??1))}}
  if(atk&&!calm)m.f=Math.max(m.f,Math.min(.35,o.stop??1)); // carry on from where the march ended
  if(!atk)m.dx+=((o.side??1)-1)*55*clamp(t/step); // guards take post on the side they guard
  if(calm){m.f=o.stop??1;m.moving=false}
  const duel=battle.orders.find(e=>e.team!==o.team&&e.i===o.i&&(atk?true:e.k==='atk'));
  if(!calm&&duel&&t>known-step*.55&&t<known){
    const p=t/(o.vet?170:200),bump=Math.abs(Math.sin(p)); // a soft, bouncy bump
    m.dx+=(o.team===side?1:-1)*bump*10;m.dy-=(o.team===side?1:-1)*bump*(atk?8:16)+Math.abs(Math.cos(p))*4;
    m.tilt=(o.team===side?1:-1)*bump*.08;if(m.say!=='!')m.say='';m.moving=true;
  }
  if(t<known)return m;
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
}
