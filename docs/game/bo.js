/* System: presentation. Draw one ordered squad token and its marks. */
function drawBattleOrder(o,n,t,step,col,rank,j,count,tied){
  let you;
    const spot=SPOTS[o.i],ours=o.team===side;
    const atk=o.k==='atk',m=behave(o,t,step),[x,y]=atk?along(pathOf(o),m.f):[spot.x,spot.y];
    const lane=ours?77:-27,gap=Math.min(38,170/count);
    const fp=atk?FileFold(f=>along(pathOf(o),f),m.f,j,total[g],gap*m.f):[x+(j-(total[g]-1)/2)*gap*Math.min(1,t/step),y];
    const ux=fp[0]+m.dx+SquadLinks.apart(battle.orders,o),uy=fp[1]+lane*(atk?m.f:1)+m.dy;
    fxUnder(o,ux,uy,t,step);
    if(atk)tied.push({link:o.link,team:o.team,x:ux,y:uy});
    if(m.hit!==undefined)impact(ux,uy-28,m.hit,col[1-o.team]);
    if(m.fell!==undefined)inkFall(ux,uy,m.fell,n,col[1-o.team]);
    CodexContrast.halo(ctx,ux,uy-12,44);
    if(ours&&rank>=2)CitadelHearth.gold(ctx,ux,uy-22,o.team,calm?0:performance.now()/1000);
    ctx.save();ctx.translate(ux,uy);ctx.rotate(m.tilt);ctx.scale(1.25,1.25*m.squat);
    CREST=false;
    runner(0,0,o.k,col[o.team],ours?rank:1,ours?unitFor(o.k):UNITS[0],n*13+(calm||!m.moving?0:t/160|0),o.vet,0);
    CREST=false;
    ctx.restore();
    if(isMine(o)){battle.at[o.k]=[ux,uy];if(battle.sel===o.k){selectRing(ux,uy-26);you=[ux,uy,o.k]}}
    fxOver(o,ux,uy,t,step);
    if(o.cmd==='rally'||o.cmd==='splash')commandMark(ux,uy,o.cmd,t,step);
    if(o.cmd==='guard')glowLine(o);
    drawBattleBadge(o,atk,ux,uy,m);
    drawBattleSpeech(o,n,ours,j,atk,ux,uy,m,t,step,col);

  return you;
}
