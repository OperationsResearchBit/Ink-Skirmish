/* System: Presentation. battle drawing, part 6 of 7. */
function facts(i,team){ // team attacking spot i
  const all=battle.orders.filter(o=>o.i===i),atk=all.filter(o=>o.team===team&&o.k==='atk'),def=all.filter(o=>o.team!==team&&o.k==='def'&&!o.cmd);
  const sides=l=>[0,1,2].filter(n=>l.some(o=>(o.side??1)===n)).map(n=>SIDES[n]).join('+');
  return{a:atk.length,got:sides(atk.filter(o=>o.stop===undefined)),held:sides(atk.filter(o=>o.stop!==undefined)),through:atk.filter(o=>o.stop===undefined).length,from:sides(atk),guard:sides(def),took:battle.took[team][i]};
}
function spotTally(spot,i,local,col){
  if(local<0)return;
  ctx.save();ctx.font="15px 'Permanent Marker',cursive";ctx.textAlign='center';ctx.textBaseline='middle';
  [side,1-side].forEach((tm,row)=>{
    const f=facts(i,tm),y=row?spot.y-88:spot.y+92,txt=f.a?`${NAME(tm)} ${f.through} of ${f.a} through ${f.took?'✓':'✗'}`:`no ${NAME(tm)} attack`;
    ctx.lineWidth=4;ctx.strokeStyle='#fbf8f1';ctx.strokeText(txt,spot.x,y);ctx.fillStyle=col[tm];ctx.fillText(txt,spot.x,y);
  });
  ctx.restore();
}
function sentence(i,team){
  const f=facts(i,team),who=NAME(team);
  if(!f.a)return `${who} did not attack.`;
  // A dot is only ever stopped by a guard on its own side, so that is the reason we give.
  if(!f.took){ // for your own side, also name a way in that had no guard
    const open=team===side?SIDES.filter((x,n)=>!battle.orders.some(o=>o.i===i&&o.team!==team&&o.k==='def'&&(o.side??1)===n)):[]; // ability guards block too
    return `${who} stopped: guard on the ${f.held}.${open.length?` Try the ${open.join(' or ')}.`:team===side?' Every side was guarded.':''}`;
  }
  return `${who} breaks through ${f.got}${f.held?`; blocked ${f.held}`:''}!`;
}
