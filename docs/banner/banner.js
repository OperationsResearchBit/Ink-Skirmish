/* Ink Skirmish banner: the waving cloth hangs from a pole. The map sits in the middle
   (X,Y offset); the margins hold pole, rings, trim and a swallowtail hem.
   Choices are fixed lists. Ownership, prices and XP gates are enforced by the server. */
(function(root){
const W=800,H=1070,X=40,Y=100;
const PAL=[
{n:'Indigo',c:'#2a3f8f',t:'#ffd23f',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Coral',c:'#e8554a',t:'#fffdf4',i:'#fffdf4',p:'rgba(255,255,255,.16)'},
{n:'Meadow',c:'#2f8f5b',t:'#ffe9a8',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Plum',c:'#6a3d9a',t:'#ffb3d9',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Sun',c:'#ffd23f',t:'#16224a',i:'#16224a',p:'rgba(0,0,0,.09)'},
{n:'Slate',c:'#3b4252',t:'#8fd0f5',i:'#eef2ff',p:'rgba(255,255,255,.12)'}];
const PATS=['None','Stripes','Dots','Waves','Checks'],EMBS=['Drop','Star','Crown','Bolt','Leaf'];
const LIST={color:PAL.map(x=>x.n),pattern:PATS,emblem:EMBS};
let cfg={color:0,pattern:1,emblem:0},layer=null,stale=true;
let wal={coins:0,xp:0,owned:null,shop:null,nick:'',stats:null,ach:{},cheevos:null},sendFn=null,onch=null,draw=()=>{};
try{const s=JSON.parse(localStorage.getItem('ink-banner'));if(s&&PAL[s.color]&&PATS[s.pattern]&&EMBS[s.emblem])cfg={color:s.color|0,pattern:s.pattern|0,emblem:s.emblem|0}}catch(e){}
function shape(c){c.beginPath();c.moveTo(8,44);c.lineTo(W-8,44);c.lineTo(W-8,H-6);c.lineTo(W/2,H-56);c.lineTo(8,H-6);c.closePath()}
function emblem(c,k,r){
  c.beginPath();
  const poly=a=>a.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*r,p[1]*r));
  if(k===0){c.moveTo(0,-r);c.bezierCurveTo(r*.9,-r*.1,r*.9,r*.95,0,r*.95);c.bezierCurveTo(-r*.9,r*.95,-r*.9,-r*.1,0,-r)}
  else if(k===1){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}}
  else if(k===2)poly([[-1,.6],[-1,-.5],[-.5,0],[0,-.7],[.5,0],[1,-.5],[1,.6]]);
  else if(k===3)poly([[.2,-1],[-.6,.1],[-.05,.1],[-.25,1],[.6,-.15],[.05,-.15]]);
  else{c.moveTo(-r*.8,r*.8);c.quadraticCurveTo(-r*1.1,-r*.9,r*.9,-r*.9);c.quadraticCurveTo(r*1.1,r*.9,-r*.8,r*.8)}
  c.closePath();c.fill();
}
function build(){
  if(!layer){layer=document.createElement('canvas');layer.width=W*2;layer.height=H*2}
  const c=layer.getContext('2d'),P=PAL[cfg.color];
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);
  c.save();shape(c);c.fillStyle=P.c;c.fill();c.clip();
  c.fillStyle=c.strokeStyle=P.p;
  if(cfg.pattern===1){c.lineWidth=14;for(let k=-H;k<W;k+=36){c.beginPath();c.moveTo(k,0);c.lineTo(k+H,H);c.stroke()}}
  else if(cfg.pattern===2){for(let y=60;y<H;y+=40)for(let x=20;x<W;x+=40){c.beginPath();c.arc(x,y,5,0,7);c.fill()}}
  else if(cfg.pattern===3){c.lineWidth=5;for(let y=70;y<H;y+=44){c.beginPath();for(let x=0;x<=W;x+=10)c.lineTo(x,y+Math.sin(x/28)*8);c.stroke()}}
  else if(cfg.pattern===4){for(let j=0;j*40<H;j++)for(let i=0;i*40<W;i++)if((i+j)%2)c.fillRect(i*40,j*40,40,40)}
  // soft light and shade so it reads as cloth
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.22)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  const g2=c.createLinearGradient(0,0,W,0);g2.addColorStop(0,'rgba(0,0,0,.16)');g2.addColorStop(.08,'rgba(0,0,0,0)');g2.addColorStop(.92,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.16)');
  c.fillStyle=g2;c.fillRect(0,0,W,H);
  shape(c);c.lineWidth=20;c.strokeStyle=P.t;c.stroke();
  c.fillStyle=P.t;c.fillRect(8,94,W-16,4);
  c.restore();
  // header: the player's emblem between two ink drops, bottom corners repeat it
  c.fillStyle=P.t;
  c.save();c.translate(W/2,72);emblem(c,cfg.emblem,24);c.restore();
  for(const dx of [-80,80]){c.save();c.translate(W/2+dx,72);emblem(c,0,10);c.restore()}
  for(const x of [150,650]){c.save();c.translate(x,1024);emblem(c,cfg.emblem,15);c.restore()}
  // pole, loops and rings
  c.fillStyle=P.t;for(let i=0;i<6;i++){const x=W*(i+.5)/6;c.fillRect(x-9,33,18,23)}
  c.lineCap='round';c.strokeStyle='#6b4a2b';c.lineWidth=14;c.beginPath();c.moveTo(10,26);c.lineTo(W-10,26);c.stroke();
  c.strokeStyle='#9a7048';c.lineWidth=4;c.beginPath();c.moveTo(14,23);c.lineTo(W-14,23);c.stroke();
  c.strokeStyle=c.fillStyle='#d9b46a';c.lineWidth=4;
  for(let i=0;i<6;i++){c.beginPath();c.arc(W*(i+.5)/6,34,11,0,7);c.stroke()}
  for(const x of [10,W-10]){c.beginPath();c.arc(x,26,9,0,7);c.fill()}
}
/* Small banner icon: shown next to a player's name and on their HQ. Centered at x,y. */
function icon(c,x,y,s){
  const P=PAL[cfg.color],h=s,w=s*.8;
  c.save();c.translate(x,y);c.lineCap='round';
  c.strokeStyle='#6b4a2b';c.lineWidth=s*.1;c.beginPath();c.moveTo(-w*.6,-h*.55);c.lineTo(w*.6,-h*.55);c.stroke();
  c.fillStyle=P.c;c.beginPath();c.moveTo(-w*.5,-h*.5);c.lineTo(w*.5,-h*.5);c.lineTo(w*.5,h*.55);c.lineTo(0,h*.35);c.lineTo(-w*.5,h*.55);c.closePath();c.fill();
  c.lineWidth=s*.07;c.strokeStyle=P.t;c.stroke();
  c.fillStyle=P.t;c.translate(0,-h*.05);emblem(c,cfg.emblem,w*.28);c.restore();
}
function toast(list){
  const d=document.createElement('div');d.textContent=list.map(a=>`🏆 ${a.n} +${a.coins} coins`).join('   ');
  d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9;background:#ffd23f;color:#16224a;font:900 15px Nunito,sans-serif;padding:8px 14px;border-radius:20px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  document.body.append(d);setTimeout(()=>d.remove(),4500);
}
function bar(label,frac){
  const d=document.createElement('div'),l=document.createElement('small'),p=document.createElement('div'),i=document.createElement('i');
  l.textContent=label;p.className='pb';i.style.width=Math.round(Math.min(1,frac)*100)+'%';p.append(i);d.append(l,p);return d;
}
function setWallet(w){
  if(!w)return;
  if(typeof w.coins==='number')wal.coins=w.coins;
  if(typeof w.xp==='number')wal.xp=w.xp;
  if(w.owned)wal.owned=w.owned;
  if(w.shop)wal.shop=w.shop;
  for(const k of ['nick','stats','ach','cheevos'])if(w[k])wal[k]=w[k];
  if(w.earned&&w.earned.length)toast(w.earned);
  const b=w.banner;
  if(b&&PAL[b.color]&&PATS[b.pattern]&&EMBS[b.emblem]){cfg={color:b.color,pattern:b.pattern,emblem:b.emblem};stale=true;try{localStorage.setItem('ink-banner',JSON.stringify(cfg))}catch(e){}}
  draw();onch&&onch();
}
function mount(parent,o){
  sendFn=o&&o.send;onch=o&&o.onchange;
  const st=document.createElement('style');
  st.textContent='.bn button{border:2px solid currentColor;border-radius:8px;background:transparent;color:inherit;padding:3px 8px;margin:2px;font-weight:700}.bn button[aria-pressed=true]{outline:3px solid #ffd23f;outline-offset:1px}.bn button:disabled{opacity:.55}.bn h4{margin:0 0 4px;font:900 14px Nunito,sans-serif}.bn small{display:block;opacity:.85}.pb{height:10px;border:2px solid currentColor;border-radius:6px;overflow:hidden;margin:2px 0 6px}.pb i{display:block;height:100%;background:#ffd23f}.bn section{margin-top:10px}';
  document.head.append(st);
  const sec=document.createElement('div');sec.className='bn';parent.append(sec);
  draw=()=>{
    sec.textContent='';
    const h=document.createElement('h4');h.textContent='Banner';sec.append(h);
    const info=document.createElement('small');
    info.textContent=wal.shop?`Painter ${wal.nick||'?'} · Coins ${wal.coins} · XP ${wal.xp}. Tap an unlocked item to buy it.`:'Connect to the server to unlock more.';
    sec.append(info);
    for(const k of ['color','pattern','emblem']){
      const r=document.createElement('div');r.append(k[0].toUpperCase()+k.slice(1)+': ');
      LIST[k].forEach((n,i)=>{
        const b=document.createElement('button'),own=!wal.shop||!wal.owned||wal.owned[k].includes(i),p=wal.shop&&wal.shop[k][i];
        b.textContent=own?n:p&&wal.xp<p[1]?`${n} · needs ${p[1]} XP`:`${n} · ${p[0]} coins`;
        b.setAttribute('aria-pressed',String(cfg[k]===i));
        if(k==='color'){b.style.background=PAL[i].c;b.style.color=PAL[i].i}
        if(!own&&p&&(wal.xp<p[1]||wal.coins<p[0]))b.disabled=true;
        b.onclick=()=>{
          if(!wal.shop){cfg[k]=i;stale=true;try{localStorage.setItem('ink-banner',JSON.stringify(cfg))}catch(e){}draw();onch&&onch();return}
          sendFn&&sendFn({t:own?'equip':'buy',k,i});
        };
        r.append(b)});
      sec.append(r)}
    if(wal.shop&&wal.owned){
      let nx=null;
      for(const k of ['color','pattern','emblem'])LIST[k].forEach((n,i)=>{
        const p=wal.shop[k][i];
        if(p&&!wal.owned[k].includes(i)){const need=Math.max(p[1]-wal.xp,0)*1000+Math.max(p[0]-wal.coins,0);if(!nx||need<nx.need)nx={n:k+' '+n,p,need}}});
      if(nx){
        const s2=document.createElement('section');s2.append(Object.assign(document.createElement('h4'),{textContent:'Next unlock: '+nx.n}));
        if(nx.p[1])s2.append(bar(`XP ${Math.min(wal.xp,nx.p[1])} / ${nx.p[1]}`,wal.xp/nx.p[1]));
        if(nx.p[0])s2.append(bar(`Coins ${Math.min(wal.coins,nx.p[0])} / ${nx.p[0]}`,wal.coins/nx.p[0]));
        sec.append(s2)}
    }
    if(wal.cheevos&&wal.stats){
      const s3=document.createElement('section');s3.append(Object.assign(document.createElement('h4'),{textContent:'Achievements'}));
      for(const c of wal.cheevos){
        const have=c.stat==='xp'?wal.xp:wal.stats[c.stat]||0,done=!!wal.ach[c.id];
        s3.append(bar(`${done?'✓ ':''}${c.n}: ${c.d} (${done?'done':Math.min(have,c.goal)+' / '+c.goal+', +'+c.coins+' coins'})`,done?1:have/c.goal))}
      sec.append(s3)}
  };
  draw();
}
root.Banner={W,H,X,Y,mount,setWallet,icon:(c,x,y,s)=>icon(c,x,y,s),invalidate(){stale=true},
  paint(ctx){if(stale){build();stale=false}ctx.drawImage(layer,0,0,W,H)}};
})(window);
