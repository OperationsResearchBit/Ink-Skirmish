function drawBattle(){
  if(!battle)return;
  battle.said??={};
  const t=battle.clock||0,step=battle.step,col=['#d92d20','#2f5bea'];
  ctx.save();ctx.setTransform(2,0,0,2,Banner.X*2,Banner.Y*2);ctx.setLineDash([]);
  inkTrails(t,step);inkDrips(t,step);inkBlots(t,step,col);inkArrows(t,step,col);drawFronts(t,step);
  const surge=k=>{const a=battle.orders.filter(o=>o.team===k&&o.k==='atk');return a.length?a.reduce((n,o)=>n+behave(o,t,step).f,0)/a.length:0}; // the tide follows each side's attackers
  fxTide([0,1].map(k=>Math.min(240,35+140*surge(k)+(battle.orders.some(o=>o.team===k&&o.boost)?45:0)+(t>step*4?30*battle.took[k].filter(Boolean).length:0))));
  const rank=myTier();
  const seen={},total={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.at={};
  let you;
  const tied=[];
  battle.orders.forEach((o,n)=>{ // one tidy rank per side per spot: yours below, theirs above
    const spot=SPOTS[o.i],ours=o.team===side,g=key(o),j=seen[g]=(seen[g]??-1)+1;
    const atk=o.k==='atk',m=behave(o,t,step),[x,y]=atk?along(pathOf(o),m.f):[spot.x,spot.y];
    const lane=ours?77:-27,gap=Math.min(38,170/total[g]);
    const ux=x+(j-(total[g]-1)/2)*gap*(atk?m.f:Math.min(1,t/step))+m.dx+SquadLinks.apart(battle.orders,o),uy=y+lane*(atk?m.f:1)+m.dy;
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
    if(o.vet||o.hurt){ // the badge sits beside the path, never on it
      let nx=-1,ny=0;
      if(atk){const path=pathOf(o),[px,py]=along(path,Math.max(0,m.f-.08)),[qx,qy]=along(path,Math.min(1,m.f+.02)),d=Math.hypot(qx-px,qy-py)||1;nx=-(qy-py)/d;ny=(qx-px)/d;if(nx>0){nx=-nx;ny=-ny}}
      const bx=ux+nx*38,by=uy+ny*38;
      ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();ctx.stroke();
      squadMark(bx,by+1,o.vet,o.hurt);
    }
    // Speech only for events: a sprint or brace you called, a squad being stopped, and each result. Each shows once, briefly.
    const broke=atk&&o.stop===undefined&&t>=step*(o.i+1)&&!!battle.took[o.team][o.i]; // fires as the objective result lands
    const event=broke?'Through!':o.zapped&&t<step?'Wounded!':o.boost&&t<step?(atk?'Sprint!':'Brace!'):{'!':`Guard ${SIDES[o.side??1]}!`,'Halt!':'Halt!','Go on!':'Go on!','Fall back!':'Fall back!'}[m.say];
    if(event&&(ours||j===0)){const key=n+event;if(battle.said[key]===undefined){battle.said[key]=t;if(broke){Sound.through?.();if(isMine(o))navigator.vibrate?.([30,40,30])}
      if(m.say==='!'){Sound.halt?.();if(isMine(o))navigator.vibrate?.(40)}} // one event: sound, touch, ink and words together
      const age=t-battle.said[key];
      if(m.say==='!'&&age<500)inkHit(ux,uy-26,age,col[1-o.team]);
      if(broke&&age<500)inkBurst(ux,uy-26,age,col[o.team]);
      if(age<1800)bubble(ux+14,uy-64,event)}
  });
  SquadLinks.draw(ctx,tied,calm?0:performance.now()/1000);
  for(const o of battle.orders)if(o.knot&&o.team===side)SquadLinks.knot(ctx,o.knot);
  if(you)youTag(...you); // drawn after every token so nothing covers it
  SPOTS.forEach((spot,i)=>{
    spotLabel(spot,i,t-step*(i+1),col);
  });
  drawStory(t,step,col);
  drawEnd(col);
  if(state==='done')drawNext();
  ctx.restore();
}
/* A pushed piece: eases off, brakes, knocks back a touch and settles. */
const slide=p=>p<.8?(q=>q*q*(3-2*q))(p/.8):p<1?1-.035*Math.sin((p-.8)/.2*Math.PI):1;
/* How a dot carries out its order. It runs at open ground, creeps up on a defended spot, then reacts to the result. */
function behave(o,t,step){
  const m={f:1,dx:0,dy:0,tilt:0,squat:1,say:'',moving:false},atk=o.k==='atk';
  const foes=battle.orders.filter(e=>e.team!==o.team&&e.i===o.i&&e.k===(atk?'def':'atk')).length;
  const clamp=v=>Math.max(0,Math.min(1,v)),known=step*(o.i+1);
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
  if(atk&&!calm)m.f=Math.max(m.f,Math.min(.35,o.stop??1)); // carry on from where the march ended
  if(!atk)m.dx+=((o.side??1)-1)*55*clamp(t/step); // guards take post on the side they guard
  if(calm){m.f=o.stop??1;m.moving=false}
  const duel=battle.orders.find(e=>e.team!==o.team&&e.i===o.i&&(atk?true:e.k==='atk'));
  if(!calm&&duel&&t>known-step*.55&&t<known){
    const p=t/(o.vet?170:200),bump=Math.abs(Math.sin(p)); // a soft, bouncy bump
    m.dx+=(o.team===side?1:-1)*bump*10;m.dy-=(o.team===side?1:-1)*bump*(atk?8:16)+Math.abs(Math.cos(p))*4;
    m.tilt=(o.team===side?1:-1)*bump*.08;if(m.say!=='!')m.say='';m.moving=true;
  }
  if(t<known)return m;
  if(o.stop!==undefined){m.f=o.stop-.12*(calm?1:clamp((t-known)/500));m.say=battle.took[o.team][o.i]?'Go on!':'Fall back!';m.squat=.86;m.tilt=.14;crumple(m,t-known);return m} // disengage
  const won=atk?battle.took[o.team][o.i]:!battle.took[1-o.team][o.i]&&foes>0,lost=atk?!won:battle.took[1-o.team][o.i];
  m.say='';m.squat=1;
  if(won){m.say=o.vet?'★★':'★';if(!calm&&t<known+1500)m.dy=-Math.abs(Math.sin((t-known)/150))*(o.vet?18:10)}
  else if(lost){m.say='…';m.squat=.84;m.tilt=.14}
  if(lost)crumple(m,t-known);
  const age=t-known,dir=o.team===side?1:-1; // the shove: toward your edge is +1
  if(!atk&&lost){
    const k=calm?1:clamp(age/220);m.dy+=dir*22*(1-(1-k)**3); // knocked back, and stays there
    if(!calm&&age<420)m.hit=age/420;
  }
  if(atk&&won&&!calm&&age<420)m.dy-=dir*26*Math.sin(Math.PI*age/420); // the winner drives in and recoils
  return m;
}
/* A beaten fighter folds like a scrap of paper for under half a second, over a spreading blot, then stands slumped. */
function crumple(m,age){
  if(calm)return;
  m.fell=age;if(age<450){const f=Math.sin(Math.floor(age*.012)/5.4*Math.PI);m.squat-=.45*f;m.tilt+=.3*f}
}
/* A wavy ink stain with thrown drops, like a spot capture in miniature. */
function inkBloom(x,y,c,g,r,alpha,seed){
  const e=1-(1-g)**3;
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=c;ctx.globalAlpha=alpha;
  ctx.beginPath();for(let n=0;n<=36;n++){const q=n*.1745,d=r*e*(1+.2*Math.sin(q*5+seed)+.14*Math.sin(q*9+seed*3));ctx.lineTo(x+Math.cos(q)*d*1.25,y+Math.sin(q)*d*.8)}ctx.fill();
  for(let n=0;n<9;n++){const q=n*.698+seed,far=r*(1.3+(n*17%10)/20)*e;ctx.beginPath();ctx.arc(x+Math.cos(q)*far*1.3,y+Math.sin(q)*far*.85,2+n%3,0,7);ctx.fill()}
  ctx.restore();
}
function impact(x,y,k,c){inkBloom(x,y,c,k,30,.42*(1-k),x*.01)}
function inkFall(x,y,age,seed,c){inkBloom(x,y+2,c,Math.min(1,age/450),22,.3,seed)}
/* Names the squad you are following. */
function youTag(x,y,k){
  const txt='YOU · '+(k==='atk'?'ATTACK':'GUARD');
  ctx.save();ctx.setLineDash([]);ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(txt).width+18;
  const right=x+36+w<=684;x=right?x+36+w/2:x-36-w/2;y-=27; // beside the token, clear of the story card below
  ctx.fillStyle='#ffd45a';ctx.strokeStyle='#2b1a10';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(x-w/2,y-11,w,22,11);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.fillText(txt,x,y+1);ctx.restore();
}
// A short ink ring where a squad was stopped, in the colour of the side that stopped it.
function inkHit(x,y,age,color){
  const a=Math.max(0,age/500);ctx.save();ctx.setLineDash([14,7]);ctx.globalAlpha=1-a;ctx.strokeStyle=color;ctx.lineWidth=6-4*a;
  ctx.beginPath();ctx.arc(x,y,calm?36:24+28*a,0,7);ctx.stroke();ctx.restore();
}
// Ink spokes flying outward in the attacker's colour when a squad gets through.
function inkBurst(x,y,age,color){
  const a=Math.max(0,age/500),r=calm?38:26+30*a;ctx.save();ctx.setLineDash([]);ctx.lineCap='round';ctx.globalAlpha=1-a;ctx.strokeStyle=color;ctx.lineWidth=5;
  for(let i=0;i<8;i++){const c=Math.cos(i*Math.PI/4),s=Math.sin(i*Math.PI/4);ctx.beginPath();ctx.moveTo(x+c*r,y+s*r);ctx.lineTo(x+c*(r+14),y+s*(r+14));ctx.stroke()}
  ctx.restore();
}
function bubble(x,y,txt){
  ctx.save();ctx.font='900 14px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=Math.max(20,ctx.measureText(txt).width+14);
  x=Math.max(36+w/2,Math.min(684-w/2,x));y=Math.max(263,Math.min(727,y)); // stay inside the map frame
  ctx.fillStyle='#fbf8f1';ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,20,10);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2b1a10';ctx.fillText(txt,x,y+1);ctx.restore();
}
/* Whiteboard storytelling: one spot at a time gets a marker circle and a plain sentence; each spot keeps its score. */
const NAME=k=>k?'Blue':'Red';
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
  if(!f.took)return `${who} stopped: guard on the ${f.held}.`;
  return `${who} breaks through ${f.got}${f.held?`; blocked ${f.held}`:''}!`;
}
/* Lamplight on the spot being settled: the rest of the table dims, a brass ring closes round it. */
function spotlight(x,y,g){
  ctx.save();ctx.setLineDash([]);
  ctx.beginPath();ctx.rect(30,245,660,500);ctx.clip();
  const veil=ctx.createRadialGradient(x,y,105,x,y,230);
  veil.addColorStop(0,'rgba(28,16,6,0)');veil.addColorStop(1,`rgba(28,16,6,${.34*g})`);
  ctx.fillStyle=veil;ctx.fillRect(30,245,660,500);
  ctx.lineCap='round';
  for(const [w,c] of [[9,'rgba(255,214,110,.35)'],[3.5,'#d9a62e']]){
    ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(x,y,108,-Math.PI/2,-Math.PI/2+Math.PI*2*g);ctx.stroke();
  }
  ctx.restore();
}
function drawStory(t,step,col){
  const n=Math.floor(t/step)-1,done=state==='done'||n>=SPOTS.length;
  let head,lines;
  if(done){
    const score=k=>battle.took[k].filter(Boolean).length,a=score(side),b=score(1-side);
    head=a>b?'You win the field':a<b?'They win the field':'Even fight';
    lines=[[`${NAME(side)} took ${a}`,col[side]],[`${NAME(1-side)} took ${b}`,col[1-side]]];
  }else if(n<0){head='Arrows drawn, squads moving';lines=[['Watch Ridge, then Bridge, then Village.','#2b2b2b']]}
  else{
    head=`${n+1} of 3: ${SPOTS[n].n}`;lines=[side,1-side].map(k=>[sentence(n,k),col[k]]);
    const g=calm?1:Math.min(1,(t-step*(n+1))/600);
    spotlight(SPOTS[n].x,SPOTS[n].y,g);
  }
  SPOTS.forEach((s,i)=>{const w=battle.took.findIndex(a=>a[i]);if(w>=0)InkBurst.draw(s.x,s.y,t-step*(i+1),col[w],{seed:i*200+1})});
  camShake(t,step);
  ctx.save();ctx.fillStyle='#fbf8f1';inkBox(100,604,520,done||n>=0?78:60,10);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#2b2b2b';ctx.font="19px 'Permanent Marker',cursive";ctx.fillText(head,360,621);
  ctx.font='900 15px Nunito,sans-serif';
  lines.forEach(([s,c],i)=>{ctx.fillStyle=c;ctx.fillText(s,360,644+i*20)});
  ctx.restore();
}
