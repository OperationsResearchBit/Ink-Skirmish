/* System: presentation. Spot radio lines follow the replay clock, so pause, speed and Replay keep them in step.
   Without battle.radio (older server) the timed radio messages show as before. */
(()=>{
  const take=handle;
  handle=m=>{if(m.t==='radio'&&m.beat&&battle?.radio)return;take(m)};
  const sync=()=>{
    if(!battle?.radio||(state!=='radio'&&state!=='done'))return;
    const due=battle.radio.filter(e=>e.at<=battle.clock),had=battle.heard||0;
    if(due.length===had)return;
    const mine=new Set(battle.radio.map(e=>e.line));
    log=[...log.filter(l=>!mine.has(l)),...due.map(e=>e.line)];
    battle.heard=due.length;
    if(due.length>had)Sound.radio();
    render();
  };
  const tick=Playback.tick;
  Playback.tick=now=>{tick(now);sync()};
})();
