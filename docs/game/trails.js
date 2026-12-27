/* VS ink: every mover leaves a wet trail in its team colour that bleeds into the paper; a taken spot bleeds outward. */
const BLEED=['217,45,32','47,91,234'];
function pool(x,y,r,k,a){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,`rgba(${BLEED[k]},${a})`);g.addColorStop(.55,`rgba(${BLEED[k]},${a*.5})`);g.addColorStop(1,`rgba(${BLEED[k]},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
}
function inkTrails(t,step){
  const f=calm?1:Math.min(1,t/step),w=.12*(.5+.5*f);
  pool(30,495,330,0,w);pool(690,495,330,1,w); // the banner's red and blue washes
  battle.orders.forEach((o,n)=>{
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275];
    const path=pathOf(o);
    if(o.k==='atk')for(let u=0;u<=Math.min(f,o.stop??1);u+=.03){const [x,y]=along(path,u);pool(x+Math.sin(u*40+n)*5,y+Math.cos(u*33+n)*5,14+u*8,o.team,.1)}
    else pool(spot.x+(n%5-2)*16,spot.y+(ours?74:-28),10+f*26,o.team,.24);
  });
}
/* A path fades once its spot is decided, so the fight still being told stands out. The followed squad stays bright. */
function pathFade(o,t,step){
  if(o.k===battle.sel&&isMine(o))return 1;
  return Math.max(.18,1-Math.max(0,t-step*(o.i+1))/1500);
}
/* Drips left where each attacker walked. They keep soaking outward for a few seconds, then stay. */
function inkDrips(t,step){
  const total={},seen={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{
    const g=key(o),j=seen[g]=(seen[g]??-1)+1;if(o.k!=='atk')return;
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],fade=pathFade(o,t,step);
    const path=pathOf(o);
    const slot=(j-(total[g]-1)/2)*Math.min(38,170/total[g]),lane=ours?77:-27;
    for(let i=1;i<18;i++){
      const u=i/18,age=calm?8000:t-u*step;if(age<0||(!calm&&u>t/step)||u>(o.stop??1))break;
      const [x,y]=along(path,u),soak=1-Math.exp(-age/2500),s=n*31+i;
      const px=x+slot*u+jit(s,9),py=y+lane*u+jit(s+5,9);
      pool(px,py,4+soak*(8+Math.abs(jit(s+2,8))),o.team,.34*fade);
      for(let d=0;d<2;d++){const a=s*2.4+d*3,r=4+soak*(9+d*6);pool(px+Math.cos(a)*r,py+Math.sin(a)*r,1.5+soak*3,o.team,.3*fade)}
    }
  });
}
function inkBleed(t,step){
  SPOTS.forEach((s,i)=>{
    const local=t-step*.75;if(local<0)return;
    const g=calm?1:Math.min(1,local/(1600+i*500)),w=[0,1].filter(k=>battle.took[k][i]);
    w.forEach((k,j)=>{
      const cx=s.x+(w.length>1?(j?30:-30):0);pool(cx,s.y,40+g*70,k,.4);
      for(let d=0;d<9;d++){const a=d*2.4+i+k,r=(60+d*37%50)*g;pool(cx+Math.cos(a)*r,s.y+Math.sin(a)*r*.8,5+d%3*3,k,.35)}
    });
  });
}
/* Arrows are brushed: smoothed, thin at the tail, full at the head. Yours follow your stroke; theirs sweep in from the far HQ. */
function smooth(t){
  let p=t.reduce((a,q,i)=>{if(!i||i===t.length-1||Math.hypot(q[0]-a.at(-1)[0],q[1]-a.at(-1)[1])>18)a.push(q);return a},[]);
  for(let n=0;n<3&&p.length>2;n++)p=[p[0],...p.slice(1).flatMap((b,i)=>{const a=p[i];return [[.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]]]}),p.at(-1)];
  return p;
}
/* The side an order works on: 0 left, 1 centre, 2 right. Same rule as server/lib/rules.js. */
const SIDES=['left','centre','right'];
function sideOf(k,i,pts){
  const {x,y}=SPOTS[i],band=dx=>dx< -35?0:dx>35?2:1;
  if(k==='def')return band(pts[pts.length>>1][0]-x);
  let a=[360,690];
  for(const b of pts){
    for(let n=1;n<=60;n++){const px=a[0]+(b[0]-a[0])*n/60,py=a[1]+(b[1]-a[1])*n/60;if(Math.hypot(px-x,py-y)<=90)return band(px-x)}
    a=b;
  }
  return band(a[0]-x);
}
function march(i,from=1){const s=SPOTS[i],c=from===1?[(360+s.x)/2+40,(275+s.y)/2]:[s.x+(from-1)*170,s.y-40];
  return Array.from({length:21},(_,n)=>{const u=n/20,v=1-u;return [v*v*360+2*u*v*c[0]+u*u*s.x,v*v*275+2*u*v*c[1]+u*u*s.y]})}
function pathOf(o){const s=SPOTS[o.i];return o.team===side?smooth([[360,690],...(o.pts||[]),...(o.pts&&o.k==='atk'?[]:[[s.x,s.y]])]):march(o.i,o.side)}
function brush(path,f,c,a){
  if(f<=0)return;
  const n=Math.max(2,Math.ceil(f*36)),p=Array.from({length:n},(_,i)=>along(path,f*i/(n-1)));
  ctx.save();ctx.strokeStyle=c;ctx.lineCap=ctx.lineJoin='round';ctx.setLineDash([]);
  for(let i=1;i<n;i++){ctx.globalAlpha=a*(.3+.7*i/n);ctx.lineWidth=2+6*i/n;ctx.beginPath();ctx.moveTo(...p[i-1]);ctx.lineTo(...p[i]);ctx.stroke()}
  const [x,y]=p.at(-1),[u,v]=p[Math.max(0,n-4)],g=Math.atan2(y-v,x-u);
  ctx.globalAlpha=a;ctx.lineWidth=5;ctx.beginPath();
  for(const d of[-.55,.55]){ctx.moveTo(x,y);ctx.quadraticCurveTo(x-13*Math.cos(g+d*.6),y-13*Math.sin(g+d*.6),x-24*Math.cos(g+d),y-24*Math.sin(g+d))}
  ctx.stroke();ctx.restore();
}
/* Draw order first (arrows), then counter order (your defense line). An arrow that meets a guard halts with a cross. */
function inkArrows(t,step,col){
  battle.orders.forEach(o=>{
    if(o.k==='atk'){
      const f=calm?1:Math.min(1,t/(step*.7)),end=o.stop??1,path=pathOf(o);
      brush(path,Math.min(f,end),col[o.team],.7*pathFade(o,t,step));
      if(o.stop!==undefined&&f>=end){const [x,y]=along(path,end);ctx.save();ctx.strokeStyle='#2b1a10';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y-10);ctx.lineTo(x+10,y+10);ctx.moveTo(x+10,y-10);ctx.lineTo(x-10,y+10);ctx.stroke();ctx.restore()}
    }else if(o.team===side&&o.pts){
      const f=calm?1:Math.max(0,Math.min(1,(t-step*.4)/(step*.5)));if(!f)return;
      const p=smooth(o.pts),n=Math.max(2,Math.ceil(p.length*f));
      ctx.save();ctx.strokeStyle=col[o.team];ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=.6*pathFade(o,t,step);ctx.lineWidth=13;ctx.setLineDash([3,17]);
      ctx.beginPath();p.slice(0,n).forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();ctx.restore();
    }
  });
}
/* Fog of war: enemy orders show only as ink soaking through the paper. Guards are much fainter. */
var fogs={},mySquad=null;
/* Enemy ink soaking through from the back of the sheet: a blotchy stain with a darker tide line, paper fibres and
   stipple dots (the dots tell it apart from your own lines without relying on colour). Drawn once per team, then reused. */
const STAINS=[];
function stain(k){
  if(STAINS[k])return STAINS[k];
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),rgb=BLEED[k];
  const blob=r=>{g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=r*(1+.3*Skins.h(i%40+k*7)+.1*Math.sin(a*5));g.lineTo(64+Math.cos(a)*q,64+Math.sin(a)*q*.82)}g.closePath()};
  const wash=g.createRadialGradient(64,64,4,64,64,58);wash.addColorStop(0,`rgba(${rgb},.55)`);wash.addColorStop(1,`rgba(${rgb},.12)`);
  blob(46);g.fillStyle=wash;g.fill();
  g.lineJoin='round';for(const [w,al] of [[9,.1],[3,.45]]){g.lineWidth=w;g.strokeStyle=`rgba(${rgb},${al})`;g.stroke()} // soft edge, tide line
  g.strokeStyle=`rgba(${rgb},.3)`;g.lineWidth=1;
  for(let i=0;i<26;i++){const a=i*2.4,r=34+(i*17%20),x=64+Math.cos(a)*r,y=64+Math.sin(a)*r*.82;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*9+Skins.h(i)*6,y+Math.sin(a)*7);g.stroke()}
  g.fillStyle=`rgba(${rgb},.75)`;
  for(let i=0;i<30;i++){const a=i*2.4,r=Math.sqrt(i/30)*38;g.beginPath();g.arc(64+Math.cos(a)*r,64+Math.sin(a)*r*.82,1.7,0,7);g.fill()}
  return STAINS[k]=c;
}
function drawFog(){
  const k=1-side,now=calm?0:performance.now()/900,img=stain(k);
  ctx.save();ctx.globalCompositeOperation='multiply';
  for(const list of Object.values(fogs))list.forEach(([x,y,a],n)=>{
    const w=92*(1+.04*Math.sin(now+n+x));
    ctx.save();ctx.translate(x,y);ctx.rotate((x*7+y*3)%63/10);ctx.globalAlpha=Math.min(1,.62*a);
    ctx.drawImage(img,-w/2,-w/2,w,w);ctx.restore();
  });
  ctx.restore();
}
/* Squad marks, inked beside a dot: gold-leaf chevrons for rank (up to three), a bandage for a wounded squad.
   Without a rank, a veteran shows two. */
function squadMark(x,y,vet,hurt,rank){
  const n=hurt?0:Math.min(3,rank??(vet?2:0));
  if(!n&&!hurt)return;
  ctx.save();ctx.translate(x,y);ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.8;ctx.lineJoin=ctx.lineCap='round';ctx.setLineDash([]);
  for(let i=0;i<n;i++){
    const dy=4-i*7;
    ctx.beginPath();ctx.moveTo(-9,dy+3);ctx.lineTo(0,dy-4);ctx.lineTo(9,dy+3);ctx.lineTo(7,dy+6);ctx.lineTo(0,dy+1);ctx.lineTo(-7,dy+6);ctx.closePath();
    ctx.fillStyle='#d9a441';ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#2b1a10';ctx.stroke();
    ctx.beginPath();ctx.moveTo(-6,dy+2);ctx.lineTo(0,dy-2.4);ctx.lineWidth=1;ctx.strokeStyle='#fff6d6';ctx.stroke(); // gold-leaf glint
  }
  if(hurt){ctx.rotate(-.6);ctx.fillStyle='#fbf8f1';ctx.fillRect(-10,-4,20,8);ctx.strokeRect(-10,-4,20,8);ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-3,4);ctx.moveTo(3,-4);ctx.lineTo(3,4);ctx.stroke()}
  ctx.restore();
}
/* Commander abilities: picked on ink cards, used in place of your defense line. */
const CMDS=[['guard','Keep guard','Your line glows. The first enemy to cross it is wounded.',1],['rally','Rally','Your team’s attackers at your spot need two guards to stop.',3],['splash','Ink Splash','Removes a guard for your first blocked attacker.',5]];
const cmdLevel=()=>1+Math.floor((wallet.xp||0)/100);
const cmdPick=()=>{try{const c=localStorage.getItem('inkCmd');return c===null?null:(CMDS.find(x=>x[0]===c&&cmdLevel()>=x[3])||CMDS[0])[0]}catch(e){return null}};
const sendCmd=()=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:'cmd',c:cmdPick()}))};
const INK_CARD='background:#fbf8f1;color:#2b1a10;border:3px solid #2b1a10;border-radius:14px 10px 16px 9px;';
function cmdPicker(done,tip){
  const box=document.createElement('div');box.innerHTML="<b style=\"font-family:'Permanent Marker',cursive;font-size:19px\">Commander ability</b>";
  for(const [id,name,text,lv] of CMDS){
    const b=document.createElement('button'),on=(cmdPick()||'guard')===id;
    b.style.cssText=INK_CARD+'display:block;width:100%;margin:6px 0;padding:8px 12px;text-align:left;'+(on?'box-shadow:4px 4px 0 #2f5bea':'');
    b.innerHTML=`<b>${name}</b>${tip===id?' <span style="color:#d92d20">★ Recommended</span>':''}<br><small>${cmdLevel()<lv?'🔒 Level '+lv+'. ':''}${text}</small>`;b.disabled=cmdLevel()<lv;if(b.disabled)b.style.opacity=.5;
    b.onclick=()=>{try{localStorage.setItem('inkCmd',id)}catch(e){}sendCmd();done(box)};box.append(b);
  }
  return box;
}
function offerCmd(){ // once, after the match that unlocks the army
  setTimeout(()=>{
    if(!armyOpen()||cmdPick()!==null)return;
    const d=document.createElement('dialog');d.style.cssText=INK_CARD+'width:min(90vw,380px)';
    const stopped=battle&&battle.orders.some(o=>o.team===side&&o.stop!==undefined);
    d.append(cmdPicker(()=>{d.close();d.remove()},stopped?'splash':'rally'));document.body.append(d);d.showModal();
  },1500);
}
/* Terrain, washed and hatched beside its spot. */
var land=[];
function drawLand(){
  ctx.save();ctx.setLineDash([]);ctx.globalAlpha=1;ctx.strokeStyle='#2b1a10';ctx.lineWidth=2.5;ctx.lineCap='round';
  for(const {k,i} of land){
    const x=SPOTS[i].x+(i===2?-100:100),y=SPOTS[i].y-35;
    if(k==='hill'){
      ctx.fillStyle='rgba(150,110,60,.3)';ctx.beginPath();ctx.moveTo(x-40,y+20);ctx.quadraticCurveTo(x,y-48,x+40,y+20);ctx.fill();ctx.stroke();
      for(let n=0;n<5;n++){ctx.beginPath();ctx.moveTo(x+4+n*6,y-8+n*5);ctx.lineTo(x-2+n*6,y+4+n*4);ctx.stroke()}
    }else for(const [a,b,r] of [[-20,4,15],[4,-10,19],[24,8,14]]){
      ctx.beginPath();ctx.moveTo(x+a,y+b);ctx.lineTo(x+a,y+b+r+9);ctx.stroke();
      ctx.fillStyle='rgba(60,105,65,.55)';ctx.beginPath();ctx.arc(x+a,y+b,r,0,7);ctx.fill();ctx.stroke();
    }
    ctx.fillStyle='#2b1a10';ctx.font="14px 'Permanent Marker',cursive";ctx.textAlign='center';ctx.fillText(k==='hill'?'Hill':'Forest',x,y+44);
  }
  ctx.restore();
}
/* The march: squads set out before the result is decided, and you get one tap. */
var battleMarch=null;
const marchF=()=>calm?.35:.35*Math.min(1,(performance.now()-battleMarch.start)/battleMarch.step);
// Your own squad is the one whose path matches your stroke; teammates share the same kind.
const ownMarch=k=>{const s=strokes.find(t=>t.k===k);if(!s)return;const gap=o=>[0,1].reduce((n,e)=>{const a=s.at(-e),b=(o.pts||[]).at(-e);return n+(b?Math.hypot(a[0]-b[0],a[1]-b[1]):1e4)},0);
  return battleMarch.orders.filter(o=>o.team===side&&o.k===k).sort((a,b)=>gap(a)-gap(b))[0]};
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
/* Battle effects: tide, flames, ability bursts, veteran glory and the fallen. Looks only. */
const FX_C=['217,45,32','47,91,234'],fxNow=()=>calm?0:performance.now()/1000;
function flame(x,y,h,dir,c){
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-h*.35,y);
  ctx.quadraticCurveTo(x-h*.4,y+dir*h*.5,x+Math.sin(fxNow()*7+x)*h*.3,y+dir*h);
  ctx.quadraticCurveTo(x+h*.45,y+dir*h*.45,x+h*.35,y);ctx.fill();
}
// Each team's tide creeps in from its own edge. A rally makes it surge.
function fxTide(push){
  const t=fxNow();
  [0,1].forEach(k=>{
    const own=k===side,base=own?745:245,dir=own?-1:1,crest=x=>base+dir*(push[k]+9*Math.sin(x/55+t*2+k*3)+5*Math.sin(x/23-t*3));
    ctx.save();ctx.fillStyle=`rgba(${FX_C[k]},.17)`;ctx.beginPath();ctx.moveTo(30,base);
    for(let x=30;x<=690;x+=15)ctx.lineTo(x,crest(x));
    ctx.lineTo(690,base);ctx.fill();
    for(let x=45;x<690;x+=30){
      const h=13+9*Math.abs(Math.sin(t*5+x));
      flame(x,crest(x),h,dir,`rgba(${FX_C[k]},.6)`);flame(x,crest(x),h*.55,dir,'rgba(255,190,50,.85)');
    }
    ctx.restore();
  });
}
function fxUnder(o,x,y,t,step){
  const n=fxNow();ctx.save();ctx.lineCap='round';
  if(o.boost&&o.k==='atk'&&t<step){ // sprint streaks
    const d=o.team===side?1:-1;ctx.strokeStyle=`rgba(${FX_C[o.team]},.8)`;ctx.lineWidth=3;
    for(let i=-2;i<=2;i++){const l=22+14*Math.abs(Math.sin(n*9+i));ctx.beginPath();ctx.moveTo(x+i*7,y+d*18);ctx.lineTo(x+i*9,y+d*(18+l));ctx.stroke()}
  }
  ctx.restore();
}
function fxOver(o,x,y,t,step){
  const known=step*(o.i+1),age=calm?2000:t-known;ctx.save();ctx.lineCap='round';
  if(o.boost&&o.k==='def'){ // brace: a brushed shield arc facing the enemy
    const a=o.team===side?-Math.PI/2:Math.PI/2;
    for(const [w,c] of [[9,'#2b1a10'],[5,`rgb(${FX_C[o.team]})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,30,a-1,a+1);ctx.stroke()}
  }
  const fell=o.k==='atk'?o.stop!==undefined:battle.took[1-o.team][o.i]&&!o.cmd;
  if(fell&&age>0){ // the loss: a grey blot, a dropped quill, and a little ghost drifting up
    ctx.fillStyle='rgba(43,26,16,.28)';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(x+Math.cos(i*2.4)*14,y+16+Math.sin(i*2.4)*5,7-i%3*2,0,7);ctx.fill()}
    ctx.strokeStyle='#2b1a10';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+12,y+22);ctx.lineTo(x+30,y+8);ctx.moveTo(x+22,y+15);ctx.lineTo(x+30,y+17);ctx.stroke();
    const up=Math.min(1,age/1800),gy=y-24-up*36,gx=x+Math.sin(up*7)*5;
    ctx.globalAlpha=.85-up*.4;ctx.fillStyle='#fbf8f1';ctx.lineWidth=2;ctx.beginPath();ctx.arc(gx,gy,10,Math.PI,0);
    ctx.lineTo(gx+10,gy+13);ctx.lineTo(gx+5,gy+8);ctx.lineTo(gx,gy+13);ctx.lineTo(gx-5,gy+8);ctx.lineTo(gx-10,gy+13);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#2b1a10';for(const e of[-4,4]){ctx.beginPath();ctx.arc(gx+e,gy,1.8,0,7);ctx.fill()}
  }
  ctx.restore();
}
/* Dot squad record on the Army screen. Rank and wounds change only through battle. */
function squadShop(){
  const box=document.createElement('div');
  const draw=()=>{
    box.innerHTML=`<b style="font-family:'Permanent Marker',cursive;font-size:19px">Your dots</b><br><small>Rank is earned in battle. Wounds clear after a match without a beating.</small>`;
    for(const [k,n] of [['atk','Attack dots'],['def','Guard dots']]){
      const s=(wallet.squad||{})[k]||{r:0,hurt:false},card=document.createElement('div');
      card.style.cssText=INK_CARD+'margin:6px 0;padding:8px 12px;text-align:left';
      card.innerHTML=`<b>${n}</b> ${'★'.repeat(s.r)}${'☆'.repeat(3-s.r)}${s.hurt?' · wounded':s.r>=2?' · veterans':''}`;
      box.append(card);
    }
  };
  window.onSquad=()=>{if(box.isConnected)draw()};draw();return box;
}
/* Fog of war: dark beyond what your HQ can see. Drawing never lifts it; only moving dots do. Looks only. */
let WAR;
const stainsOnly=drawFog;
drawFog=function(){
  stainsOnly();
  WAR=WAR||Object.assign(document.createElement('canvas'),{width:660,height:500});
  const m=WAR.getContext('2d');m.globalCompositeOperation='source-over';m.clearRect(0,0,660,500);
  m.fillStyle='rgba(30,30,40,.74)';m.fillRect(0,0,660,500);m.globalCompositeOperation='destination-out';
  const see=(x,y,r)=>{const g=m.createRadialGradient(x-30,y-245,r*.55,x-30,y-245,r);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');m.fillStyle=g;m.fillRect(0,0,660,500)};
  see(360,720,300);
  ctx.drawImage(WAR,30,245);
};
