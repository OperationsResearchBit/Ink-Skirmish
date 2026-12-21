/* End of battle: every player's unit, what it did, and a star for the best. Tap the map to hide or show. */
function drawMvp(){
  if(state!=='done'||!battle||battle.hide||!battle.orders.some(o=>o.name))return;
  const col=['#d92d20','#2f5bea'],players={};
  for(const o of battle.orders){
    const took=battle.took[o.team][o.i],held=!battle.took[1-o.team][o.i]&&battle.orders.some(e=>e.team!==o.team&&e.k==='atk'&&e.i===o.i);
    const pts=o.k==='atk'?(took?3:0):(held?2:0),spot=SPOTS[o.i].n;
    const deed=o.k==='atk'?(took?'took ':'charged ')+spot:(held?'held ':'guarded ')+spot;
    const p=players[o.who]||(players[o.who]={name:o.name,team:o.team,score:0,best:-1});
    p.score+=pts;if(pts>p.best){p.best=pts;p.deed=deed;p.k=o.k}
  }
  const all=Object.values(players),top=Math.max(...all.map(p=>p.score));
  ctx.save();ctx.fillStyle='#fbf8f1';inkBox(36,250,648,490,14);
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#2b2b2b';ctx.font="30px 'Permanent Marker',cursive";ctx.fillText('MVP units',360,284);
  [side,1-side].forEach((t,c)=>all.filter(p=>p.team===t).forEach((p,i)=>{
    const x=60+c*318,y=362+i*82,mine=t===side;
    ctx.save();ctx.translate(x+24,y+18);runner(0,0,p.k,col[t],mine?myTier():1,mine?unitFor(p.k):UNITS[0],i*13);ctx.restore();
    ctx.textAlign='left';ctx.fillStyle=col[t];ctx.font="20px 'Permanent Marker',cursive";ctx.fillText((top&&p.score===top?'★ ':'')+p.name,x+62,y-10);
    ctx.fillStyle='#2b2b2b';ctx.font='900 15px Nunito,sans-serif';ctx.fillText(p.deed,x+62,y+13);
  }));
  ctx.restore();
}
