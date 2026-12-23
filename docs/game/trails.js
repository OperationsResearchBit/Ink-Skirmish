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
/* Drips left where each attacker walked. They keep soaking outward for a few seconds, then stay. */
function inkDrips(t,step){
  const total={},seen={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{
    const g=key(o),j=seen[g]=(seen[g]??-1)+1;if(o.k!=='atk')return;
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275];
    const path=pathOf(o);
    const slot=(j-(total[g]-1)/2)*Math.min(38,170/total[g]),lane=ours?77:-27;
    for(let i=1;i<18;i++){
      const u=i/18,age=calm?8000:t-u*step;if(age<0||(!calm&&u>t/step)||u>(o.stop??1))break;
      const [x,y]=along(path,u),soak=1-Math.exp(-age/2500),s=n*31+i;
      const px=x+slot*u+jit(s,9),py=y+lane*u+jit(s+5,9);
      pool(px,py,4+soak*(8+Math.abs(jit(s+2,8))),o.team,.34);
      for(let d=0;d<2;d++){const a=s*2.4+d*3,r=4+soak*(9+d*6);pool(px+Math.cos(a)*r,py+Math.sin(a)*r,1.5+soak*3,o.team,.3)}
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
      brush(path,Math.min(f,end),col[o.team],.7);
      if(o.stop!==undefined&&f>=end){const [x,y]=along(path,end);ctx.save();ctx.strokeStyle='#2b1a10';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y-10);ctx.lineTo(x+10,y+10);ctx.moveTo(x+10,y-10);ctx.lineTo(x-10,y+10);ctx.stroke();ctx.restore()}
    }else if(o.team===side&&o.pts){
      const f=calm?1:Math.max(0,Math.min(1,(t-step*.4)/(step*.5)));if(!f)return;
      const p=smooth(o.pts),n=Math.max(2,Math.ceil(p.length*f));
      ctx.save();ctx.strokeStyle=col[o.team];ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=.6;ctx.lineWidth=13;ctx.setLineDash([3,17]);
      ctx.beginPath();p.slice(0,n).forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();ctx.restore();
    }
  });
}
/* Fog of war: enemy orders show only as ink soaking through the paper. Guards are much fainter. */
var fogs={},mySquad=null;
function drawFog(){
  const k=1-side,now=calm?0:performance.now()/900;
  for(const list of Object.values(fogs))list.forEach(([x,y,a],n)=>{
    const r=30+5*Math.sin(now+n+x);
    pool(x,y,r,k,.17*a);
    for(let d=0;d<4;d++){const g=d*1.9+x;pool(x+Math.cos(g)*r*.8,y+Math.sin(g)*r*.6,5+d*2,k,.12*a)}
  });
}
/* Squad marks, inked beside a dot: a gold star for a veteran, a bandage for a wounded squad. */
function squadMark(x,y,vet,hurt){
  if(!vet&&!hurt)return;
  ctx.save();ctx.translate(x,y);ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.8;ctx.lineJoin=ctx.lineCap='round';
  if(vet){ctx.fillStyle='#e0ac2b';ctx.beginPath();for(let i=0;i<10;i++){const g=i*Math.PI/5-Math.PI/2,r=i%2?4:9;ctx.lineTo(r*Math.cos(g),r*Math.sin(g))}ctx.closePath();ctx.fill();ctx.stroke()}
  else{ctx.rotate(-.6);ctx.fillStyle='#fbf8f1';ctx.fillRect(-10,-4,20,8);ctx.strokeRect(-10,-4,20,8);ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-3,4);ctx.moveTo(3,-4);ctx.lineTo(3,4);ctx.stroke()}
  ctx.restore();
}
/* Commander abilities: picked on ink cards, used in place of your defense line. */
const CMDS=[['splash','Ink Splash','Washes out one enemy guard at your spot.'],['rally','Rally','Your team’s attackers at your spot fight as veterans.'],['','Keep guard','Your line defends as before.']];
const cmdPick=()=>{try{return localStorage.getItem('inkCmd')}catch(e){return null}};
const sendCmd=()=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:'cmd',c:armyOpen()?cmdPick():null}))};
const INK_CARD='background:#fbf8f1;color:#2b1a10;border:3px solid #2b1a10;border-radius:14px 10px 16px 9px;';
function cmdPicker(done,tip){
  const box=document.createElement('div');box.innerHTML="<b style=\"font-family:'Permanent Marker',cursive;font-size:19px\">Commander ability</b>";
  for(const [id,name,text] of CMDS){
    const b=document.createElement('button'),on=(cmdPick()||'')===id;
    b.style.cssText=INK_CARD+'display:block;width:100%;margin:6px 0;padding:8px 12px;text-align:left;'+(on?'box-shadow:4px 4px 0 #2f5bea':'');
    b.innerHTML=`<b>${name}</b>${tip===id?' <span style="color:#d92d20">★ Recommended</span>':''}<br><small>${text}</small>`;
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
