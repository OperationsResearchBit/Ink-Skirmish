function playHtml(){
    let h=box(30,100,660,55,'big',state==='plan'?`${me}, ${side?'Blue':'Red'} force: ${time}s`:state==='radio'?'Radio traffic':gain.title,40)
     +box(30,180,660,50,'',state==='plan'?(tutOn?tutMsg():armyOpen()?log[0]:training()+'\n'+log[0]):'Orders are in. Watch the battle.',21)
     +box(30,245,660,500,'soft','',20,'border-radius:12px')
     +box(300,690,120,40,'ring','HQ',22,'padding-top:8px');
    SPOTS.forEach((o,i)=>{
      const who=state!=='plan'?'':team.map(t=>t.i===i?t.name+(t.k==='atk'?' attacks':' holds'):'').filter(Boolean).join('\n');
      h+=box(o.x-70,o.y-25,140,50,'ring',o.n,24,'border-radius:25px;padding-top:11px')+box(o.x-90,o.y+66,180,80,'',who,18,'line-height:22px');
    });
    if(state==='plan')h+=box(30,755,660,50,'',recap(),21,'line-height:24px')
      +box(40,820,200,58,tool==='atk'?'red big':'soft big','Attack',26,'border-radius:12px;padding-top:14px')
      +box(260,820,200,58,tool==='def'?'blue big':'soft big','Defend',26,'border-radius:12px;padding-top:14px')
      +box(480,820,200,58,'sun big','Ready',26,'border-radius:12px;padding-top:14px');
    else{
      h+=box(30,752,660,66,'',(state==='done'?[gain.bonus?`Daily first-win bonus: +${gain.bonus} coins`:log.at(-1),nudge]:log.slice(-2)).join('\n'),20,'line-height:30px');
      if(state==='done')h+=box(150,825,420,60,'sun big',`+${gain.c} coins, +${gain.x} XP. Play again`,22,'border-radius:30px;padding-top:15px');
      if(state==='done')h+=box(150,895,205,50,'soft','Share card',22,'border-radius:25px;padding-top:11px');
      if(state==='done')h+=box(365,895,205,50,'soft','Home',22,'border-radius:25px;padding-top:11px');
    }
  return h;
}
/* Command training: one skill per match until the army unlocks. */
function training(){
  const i=Math.min(gamesPlayed(),ARMY_GAMES-1);
  return `Training ${i+1} of ${ARMY_GAMES}: `+['send one arrow and one line.','guard where the scout says.','guard one side of a spot to block.'][i];
}
