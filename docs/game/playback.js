/* Radio Traffic playback: pause, slow, speed up or replay the battle on your screen only, and tap one of your
   squads to follow it. The battle runs on its own clock, so nothing here touches the match or the server. */
const Playback=(()=>{
  let speed=1,paused=false,last=0,seen=null;
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);z-index:3;display:none;gap:6px;white-space:nowrap';
  const button=(label,name,on)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',name);b.onclick=()=>{on();paint();refresh()};bar.append(b);return b};
  const pause=button('❚❚','Pause',()=>paused=!paused);
  const rates=[.5,1,2].map(r=>[r,button(r+'×','Speed '+r,()=>{speed=r;paused=false})]);
  button('↺','Replay',()=>{if(battle){battle.clock=0;battle.said={};paused=false}});
  const look=(b,on)=>b.style.cssText=`min-width:44px;min-height:40px;font:900 15px Nunito,sans-serif;border:2px solid #2b1a10;border-radius:12px 9px 13px 8px;background:${on?'#2b1a10':'#fbf8f1'};color:${on?'#fbf8f1':'#2b1a10'}`;
  function paint(){
    pause.textContent=paused?'▶':'❚❚';pause.setAttribute('aria-label',paused?'Play':'Pause');look(pause,paused);
    [...bar.children].slice(1).forEach(b=>look(b,false));rates.forEach(([r,b])=>look(b,r===speed));
  }
  paint();document.body.append(bar);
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
      bar.style.top=view.getBoundingClientRect().top+8+'px';
      if(battle!==seen){seen=battle;paused=false;battle.clock=0;battle.said={};battle.sel=battle.sel||'atk';paint()}
      else if(!paused)battle.clock=Math.min(battle.clock+dt*speed,battle.step*4+7000);
    },
    get paused(){return paused}
  };
})();
/* Teammates share your colour, so your own squads are the orders that end where your strokes ended. */
function isMine(o){
  return o.team===side&&!!o.pts&&strokes.some(t=>{if(t.k!==o.k)return false;const [x,y]=clampPt(sentPts(t).at(-1));return Math.hypot(o.pts.at(-1)[0]-x,o.pts.at(-1)[1]-y)<3});
}
/* A hand-drawn ring that marks the selected squad. */
function selectRing(x,y){
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([9,5]);ctx.lineCap='round';
  for(const [w,c] of [[7,'#2b1a10'],[3.5,'#ffd45a']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.ellipse(x,y,29,29,0,0,7);ctx.stroke()}
  ctx.restore();
}
/* Commander abilities have their own shapes: Rally is a pointed gold sunburst, Ink Splash is wavy dark ripples. */
function commandMark(x,y,cmd,t,step){
  const live=t<step*1.6,g=calm?.5:(t/1100)%1,rally=cmd==='rally';
  ctx.save();ctx.setLineDash([]);ctx.lineJoin=ctx.lineCap='round';
  if(live&&rally){
    ctx.translate(x,y);ctx.rotate(calm?0:t/900);ctx.fillStyle='#e0ac2b';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.5;
    for(let i=0;i<12;i++){const a=i*Math.PI/6,r=62+g*30+(i%2)*14;ctx.beginPath();ctx.moveTo(Math.cos(a-.11)*34,Math.sin(a-.11)*34);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);ctx.lineTo(Math.cos(a+.11)*34,Math.sin(a+.11)*34);ctx.closePath();ctx.fill();ctx.stroke()}
  }else if(live){
    ctx.strokeStyle='#3b2a6b';
    for(let n=0;n<3;n++){const q=(g+n/3)%1;ctx.globalAlpha=1-q;ctx.lineWidth=7-q*4;ctx.beginPath();
      for(let i=0;i<=48;i++){const a=i/48*6.283,r=30+q*70+Math.sin(a*9)*5;ctx[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.stroke()}
  }
  ctx.restore();ctx.save(); // name tag stays, so the ability can still be read afterwards
  const label=rally?'★ RALLY':'≋ INK SPLASH';ctx.font="14px 'Permanent Marker',cursive";ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(label).width+16;ctx.globalAlpha=live?1:.75;ctx.setLineDash([]);
  ctx.fillStyle=rally?'#e0ac2b':'#3b2a6b';ctx.fillRect(x-w/2,y+27,w,20);
  ctx.fillStyle=rally?'#2b1a10':'#fbf8f1';ctx.fillText(label,x,y+37);ctx.restore();
}
