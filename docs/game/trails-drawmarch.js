/* System: Presentation. trails drawing, part 9 of 12. */
function drawMarch(){
  if(!battleMarch||battle)return;
  const col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  fxTide([0,1].map(k=>15+120*marchF()*.5+(k===side&&battleMarch.tap?45:0)));
  marchFog();
  const tied=[],says=[];
  battleMarch.orders.forEach((o,n)=>{
    let [x,y]=o.k==='atk'?along(pathOf(o),marchF()):[SPOTS[o.i].x+((o.side??1)-1)*55,SPOTS[o.i].y+(o.team===side?77:-27)];
    const own=ownMarch(o.k)===o,mine=own&&battleMarch.tap===o.k;
    x+=SquadLinks.apart(battleMarch.orders,o);
    if(o.k==='atk')[x,y]=cabinPull(x,y); // looks only: dots drift toward a nearby cabin
    CREST=false;
    tied.push({link:o.link,team:o.team,x,y});
    CodexContrast.halo(ctx,x,y-12,44);
    if(o.team===side&&myTier()>=2)CitadelHearth.gold(ctx,x,y-22,o.team,calm?0:performance.now()/1000);
    ctx.save();ctx.translate(x,y);ctx.scale(1.25,1.25);runner(0,0,o.k,col[o.team],o.team===side?myTier():1,o.team===side?unitFor(o.k):UNITS[0],n*13+(calm?0:performance.now()/160|0),o.vet,0);ctx.restore();
    CREST=false;
    if(mine)says.push([x,y-44,o.k==='atk'?'Sprint!':'Brace!']);
    else if(own&&!battleMarch.tap)says.push([x,y-44,o.k==='atk'?'Tap: Sprint':'Tap: Brace']);
  });
  says.forEach(s=>bubble(...s)); // on top of every dot
  SquadLinks.draw(ctx,tied,calm?0:performance.now()/1000);
  for(const o of battleMarch.orders)if(o.knot&&o.team===side)SquadLinks.knot(ctx,o.knot);
  ctx.fillStyle='#fbf8f1';inkBox(100,250,520,44,10);ctx.fillStyle='#2b2b2b';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font="17px 'Permanent Marker',cursive";ctx.fillText(battleMarch.tap?'Order given!':'One tap: attacker sprints, guard braces',360,272);
  ctx.restore();
}
