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
const SKN=['Ink','Crayon','Pencil','Powder'];
const LIST={color:PAL.map(x=>x.n),pattern:PATS,emblem:EMBS,skin:SKN};
let cfg={color:0,pattern:1,emblem:0,skin:0},layer=null,stale=true;
let wal={coins:0,xp:0,owned:null,shop:null,nick:'',stats:null,ach:{},cheevos:null},sendFn=null,onch=null,draw=()=>{};
try{const s=JSON.parse(localStorage.getItem('ink-banner'));if(s&&PAL[s.color]&&PATS[s.pattern]&&EMBS[s.emblem])cfg={color:s.color|0,pattern:s.pattern|0,emblem:s.emblem|0,skin:SKN[s.skin]?s.skin:0}}catch(e){}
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
function drawPat(c,k,w,h,s){
  if(k===1){c.lineWidth=14*s;for(let q=-h;q<w;q+=36*s){c.beginPath();c.moveTo(q,0);c.lineTo(q+h,h);c.stroke()}}
  else if(k===2){for(let y=60*s;y<h;y+=40*s)for(let x=20*s;x<w;x+=40*s){c.beginPath();c.arc(x,y,5*s,0,7);c.fill()}}
  else if(k===3){c.lineWidth=5*s;for(let y=70*s;y<h;y+=44*s){c.beginPath();for(let x=0;x<=w;x+=10*s)c.lineTo(x,y+Math.sin(x/(28*s))*8*s);c.stroke()}}
  else if(k===4){for(let j=0;j*40*s<h;j++)for(let i=0;i*40*s<w;i++)if((i+j)%2)c.fillRect(i*40*s,j*40*s,40*s,40*s)}
}
function build(){
  if(!layer){layer=document.createElement('canvas');layer.width=W*2;layer.height=H*2}
  const c=layer.getContext('2d'),P=PAL[cfg.color];
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);
  c.save();shape(c);c.fillStyle=P.c;c.fill();c.clip();
  c.fillStyle=c.strokeStyle=P.p;
  drawPat(c,cfg.pattern,W,H,1);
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
/* Icon just left of a centered name, so it never covers the first letter. */
function nameIcon(c,text,cx,y,px,s){
  c.save();c.font='900 '+px+'px Nunito, sans-serif';const w=c.measureText(text).width;c.restore();
  icon(c,Math.max(cx-w/2-s*.6,cx-145+s*.5),y,s);
}
function toast(list,text){
  const d=document.createElement('div');d.textContent=text||list.map(a=>`🏆 ${a.n} +${a.coins} coins`).join('   ');
  d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9;background:#ffd23f;color:#16224a;font:900 15px Nunito,sans-serif;padding:8px 14px;border-radius:20px;max-width:90vw;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  document.body.append(d);setTimeout(()=>d.remove(),text?9000:4500);
}
function bar(label,frac,thin){
  const d=document.createElement('div'),l=document.createElement('small'),p=document.createElement('div'),i=document.createElement('i');
  l.textContent=label;p.className='pb'+(thin?' thin':'');i.style.width=Math.round(Math.min(1,frac)*100)+'%';p.append(i);d.append(l,p);return d;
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
  if(b&&PAL[b.color]&&PATS[b.pattern]&&EMBS[b.emblem]){cfg={color:b.color,pattern:b.pattern,emblem:b.emblem,skin:SKN[b.skin]?b.skin:0};stale=true;try{localStorage.setItem('ink-banner',JSON.stringify(cfg))}catch(e){}}
  draw();onch&&onch();
}
const CSS=`#opts{width:min(92vw,360px);box-sizing:border-box}
#opts .tabs{display:flex;gap:4px;border-bottom:2px solid currentColor;padding-bottom:8px}
#opts .tabs button{flex:1;border:0;background:transparent;color:inherit;font-weight:900;padding:6px 2px;border-radius:9px;opacity:.75}
#opts .tabs button[aria-selected=true]{background:#ffd23f;color:#16224a;opacity:1}
#opts .pane{display:flex;flex-direction:column;gap:12px}#opts .pane[hidden]{display:none}
#opts .cta{background:#ffd23f;color:#16224a;border:3px solid #16224a;border-radius:14px;padding:12px;font:900 20px Nunito,sans-serif;cursor:pointer}
#opts .cta:disabled{opacity:.55}
#opts .links{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
#opts h4{margin:0;font:900 11px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.08em;opacity:.8}
#opts small{display:block;opacity:.85}
#opts .who{display:flex;align-items:center;gap:10px}#opts .who canvas{width:40px;height:44px}#opts .who b{font:900 16px Nunito,sans-serif;display:block}
#opts .chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
#opts .chip{width:50px;padding:3px 2px;border:2px solid currentColor;border-radius:10px;background:transparent;color:inherit;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 10px/1.1 Nunito,sans-serif;cursor:pointer}
#opts .chip canvas{width:40px;height:40px;border-radius:6px;display:block}
#opts .chip[aria-pressed=true]{outline:3px solid #ffd23f;outline-offset:1px}
#opts .chip.lock canvas{opacity:.4}#opts .chip:disabled{opacity:.6;cursor:default}
#opts .pb{height:10px;border:2px solid currentColor;border-radius:6px;overflow:hidden;margin:2px 0 0}#opts .pb.thin{height:6px;border-width:1.5px}
#opts .pb i{display:block;height:100%;background:#ffd23f}
#opts .ach{display:flex;flex-direction:column;gap:2px}#opts .ach.done{opacity:.55}
#opts .ah{display:flex;justify-content:space-between;gap:8px;font:900 13px Nunito,sans-serif}#opts .ah span{font-weight:700;font-size:11px;white-space:nowrap}
#opts .ash{display:flex;justify-content:space-between;font-size:11px}`;
function mini(w,h,fn){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);fn(x);return c}
function chip(k,i,own,p){
  const P=PAL[cfg.color],b=document.createElement('button');
  b.className='chip'+(own?'':' lock');b.title=LIST[k][i];
  b.append(mini(40,40,x=>{
    if(k==='color'){x.fillStyle=PAL[i].c;x.fillRect(0,0,40,40);x.fillStyle=PAL[i].t;x.fillRect(0,0,40,5);x.fillRect(0,35,40,5)}
    else if(k==='skin'){x.fillStyle='#f4e8c8';x.fillRect(0,0,40,40);x.strokeStyle='#d92d20';x.lineWidth=7;x.lineCap=x.lineJoin='round';root.Skins&&Skins.line(x,[[6,32],[14,14],[24,28],[34,8]],i,7)}
    else{x.fillStyle=P.c;x.fillRect(0,0,40,40);
      if(k==='pattern'){x.fillStyle=x.strokeStyle=P.p.replace(/[\d.]+\)$/,'.45)');drawPat(x,i,40,40,.45)}
      else{x.fillStyle=P.t;x.translate(20,20);emblem(x,i,13)}}}));
  const t=document.createElement('span');
  t.textContent=own?LIST[k][i]:p&&wal.xp<p[1]?'🔒 '+p[1]+' XP':p[0]+' coins';
  b.append(t);return b;
}
function mount(parent,o){
  sendFn=o&&o.send;onch=o&&o.onchange;
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  const P={};for(const n of ['play','banner','awards','account'])P[n]=parent.querySelector('#p-'+n);
  const tabs=[...parent.querySelectorAll('.tabs button')];
  tabs.forEach(t=>t.onclick=()=>{tabs.forEach(u=>u.setAttribute('aria-selected',String(u===t)));for(const n in P)P[n].hidden=n!==t.dataset.p});
  const acct=parent.querySelector('#acct');
  draw=()=>{
    const lvl=1+Math.floor(wal.xp/100),who=document.createElement('div');who.className='who';
    who.append(mini(40,44,x=>icon(x,20,22,38)));
    const nm=document.createElement('div'),b=document.createElement('b');b.textContent=wal.nick||'Painter';
    const sm=document.createElement('small');sm.textContent=`Level ${lvl} · ${wal.coins} coins · ${wal.xp} XP`;nm.append(b,sm);who.append(nm);
    acct.textContent='';acct.append(who);
    const tip=document.createElement('small');tip.style.marginTop='8px';
    tip.textContent='Your recovery code brings back your painter name, coins, XP, banner and awards. Save it somewhere safe.';acct.append(tip);
    // banner pane
    const sec=P.banner;sec.textContent='';
    const w2=who.cloneNode(false);w2.className='who';w2.append(mini(40,44,x=>icon(x,20,22,38)));
    const n2=document.createElement('div');n2.innerHTML='<b></b><small></small>';n2.firstChild.textContent=wal.nick||'Painter';
    n2.lastChild.textContent=wal.shop?`${wal.coins} coins · ${wal.xp} XP. Tap to buy or equip.`:'Connect to the server to unlock more.';w2.append(n2);sec.append(w2);
    for(const k of ['color','pattern','emblem','skin']){
      const r=document.createElement('div');r.append(Object.assign(document.createElement('h4'),{textContent:k}));
      const cs=document.createElement('div');cs.className='chips';
      LIST[k].forEach((n,i)=>{
        const own=!wal.shop||!wal.owned||wal.owned[k].includes(i),p=wal.shop&&wal.shop[k][i];
        const bt=chip(k,i,own,p);
        bt.setAttribute('aria-pressed',String(cfg[k]===i));
        if(!own&&p&&(wal.xp<p[1]||wal.coins<p[0]))bt.disabled=true;
        bt.onclick=()=>{
          if(!wal.shop){cfg[k]=i;stale=true;try{localStorage.setItem('ink-banner',JSON.stringify(cfg))}catch(e){}draw();onch&&onch();return}
          sendFn&&sendFn({t:own?'equip':'buy',k,i});
        };
        cs.append(bt)});
      r.append(cs);sec.append(r)}
    if(wal.shop&&wal.owned){
      let nx=null;
      for(const k of ['color','pattern','emblem','skin'])LIST[k].forEach((n,i)=>{
        const p=wal.shop[k][i];
        if(p&&!wal.owned[k].includes(i)){const need=Math.max(p[1]-wal.xp,0)*1000+Math.max(p[0]-wal.coins,0);if(!nx||need<nx.need)nx={n:k+' '+n,p,need}}});
      if(nx){
        const s2=document.createElement('div');s2.append(Object.assign(document.createElement('h4'),{textContent:'Next unlock: '+nx.n}));
        if(nx.p[1])s2.append(bar(`XP ${Math.min(wal.xp,nx.p[1])} / ${nx.p[1]}`,wal.xp/nx.p[1],1));
        if(nx.p[0])s2.append(bar(`Coins ${Math.min(wal.coins,nx.p[0])} / ${nx.p[0]}`,wal.coins/nx.p[0],1));
        sec.append(s2)}
    }
    // awards pane
    const aw=P.awards;aw.textContent='';
    if(wal.cheevos&&wal.stats){
      const n=wal.cheevos.filter(c=>wal.ach[c.id]).length;
      aw.append(Object.assign(document.createElement('h4'),{textContent:`Awards ${n} / ${wal.cheevos.length}`}));
      [...wal.cheevos].sort((a,b)=>!!wal.ach[a.id]-!!wal.ach[b.id]).forEach(c=>{
        const have=c.stat==='xp'?wal.xp:wal.stats[c.stat]||0,done=!!wal.ach[c.id],d=document.createElement('div');
        d.className='ach'+(done?' done':'');
        d.innerHTML='<div class="ah"><b></b><span></span></div><small></small><div class="pb thin"><i></i></div>';
        d.querySelector('b').textContent=(done?'✓ ':'')+c.n;
        d.querySelector('span').textContent=done?'done':`${Math.min(have,c.goal)} / ${c.goal} · +${c.coins} coins`;
        d.querySelector('small').textContent=c.d;
        d.querySelector('i').style.width=Math.round(Math.min(1,done?1:have/c.goal)*100)+'%';
        aw.append(d)})
    }else aw.append(Object.assign(document.createElement('small'),{textContent:'Connect to the server to see awards.'}));
  };
  draw();
}
root.Banner={W,H,X,Y,mount,setWallet,skin:()=>cfg.skin|0,icon:(c,x,y,s)=>icon(c,x,y,s),nameIcon,say:text=>toast(null,text),invalidate(){stale=true},
  paint(ctx){if(stale){build();stale=false}ctx.drawImage(layer,0,0,W,H)}};
})(window);
