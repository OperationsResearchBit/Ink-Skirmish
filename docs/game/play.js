function playHtml(){
    let h=box(30,100,660,55,'big',state==='plan'? `${me}, ${side?'Blue':'Red'} force: ${time}s`:state==='radio'?'Radio traffic':gain.title,40)
     +box(30,180,660,50,'',state==='plan'?(tutOn?tutMsg():armyOpen()?log[0]:training()+'\\n'+log[0]):state==='done'?(gain.line||'Match complete.'):'Facing: '+opponents,21)
     +box(30,245,660,500,'soft','',20,'border-radius:12px')
     +box(300,690,120,40,'ring','HQ',22,'padding-top:8px');
    SPOTS.forEach((o,i)=>{
      
      h+=box(o.x-70,o.y-25,140,50,'ring',o.n,24,'border-radius:25px;padding-top:11px');
    });
    if(state==='plan')h+=box(30,757,660,50,'note',recap(),21,'line-height:24px')
      +box(40,830,200,58,`wax atk${tool==='atk'?' on':''}`,'Attack',26)
      +box(480,830,200,58,`wax def${tool==='def'?' on':''}`,'Defend',26)
      +box(260,824,200,70,'wax ready','Ready\\nnext turn',26);
    else{
      h+=box(30,752,660,66,'',(state==='done'?[gain.bonus?`Daily first-win bonus: +${gain.bonus} coins`:log.at(-1),nudge]:log.slice(-2)).join('\\n'),20,'line-height:30px');
      if(state==='done')h+=box(150,825,420,60,'wax gold',`+${gain.c} coins, +${gain.x} painter XP. Play again`,22,'border-radius:30px;padding-top:15px');
      if(state==='done')h+=box(150,895,205,50,'wax gold','Share card',22,'border-radius:25px;padding-top:11px');
      if(state==='done')h+=box(365,895,205,50,'wax gold','Home',22,'border-radius:25px;padding-top:11px');
    }
  return h;
}
/* Command training: one skill per match until the army unlocks. */
function training(){
  const i=Math.min(gamesPlayed(),ARMY_GAMES-1);
  return `Training ${i+1} of ${ARMY_GAMES}: `+['send one arrow and one line.','guard where the scout says.','guard one side of a spot to block.'][i];
}
