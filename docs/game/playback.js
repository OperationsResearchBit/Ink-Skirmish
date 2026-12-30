/* Radio Traffic playback: pause, slow, speed up or replay the battle on your screen only, and tap one of your
   squads to follow it. The battle runs on its own clock, so nothing here touches the match or the server. */
const Playback=(()=>{
  let speed=1,paused=false,last=0,seen=null;
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);z-index:3;display:none;gap:6px;white-space:nowrap';
  const button=(label,name,on)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',name);b.onclick=()=>{on();paintPlayback(pause,paused,rates,speed,bar);refresh()};bar.append(b);return b};
  const pause=button('❚❚','Pause',()=>paused=!paused);
  const rates=[.5,1,2].map(r=>[r,button(r+'×','Speed '+r,()=>{speed=r;paused=false})]);
  button('↺','Replay',()=>{if(battle){battle.clock=0;battle.said={};paused=false}});

  paintPlayback(pause,paused,rates,speed,bar);document.body.append(bar);
  view.addEventListener('pointerdown',e=>{ // follow one of your squads
    if(!battle||!battle.at)return;
    const p=pick(e);if(!p)return;
    const hit=Object.entries(battle.at).map(([k,[x,y]])=>[k,Math.hypot(x-p[0],y-p[1])]).sort((a,b)=>a[1]-b[1])[0];
    if(hit&&hit[1]<40){battle.sel=hit[0];refresh()}
  });
  return{
    tick(now){
      const dt=Math.min(now-last,250);last=now;
      const show=!!battle&&(state==='radio'||state==='done');
      bar.style.display=show?'flex':'none';
      if(!show)return;
      const h=$('htop'),under=h&&h.offsetWidth>innerWidth*.9?h.offsetHeight:0; // a side rail does not count
      bar.style.top=Math.max(view.getBoundingClientRect().top,under)+8+'px';
      if(battle!==seen){seen=battle;paused=false;battle.clock=0;battle.said={};battle.sel=battle.sel||'atk';paintPlayback(pause,paused,rates,speed,bar)}
      else if(!paused)battle.clock=Math.min(battle.clock+dt*speed,battle.step*4+7000);
    },
    get paused(){return paused}
  };
})();
