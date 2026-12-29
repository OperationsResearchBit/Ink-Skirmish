/* System: presentation. Approach, peek and dash animation. */
function behaviorApproach(o,m,t,step,foes,known,atk,clamp){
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
}
