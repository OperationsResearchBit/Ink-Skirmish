/* Ink Skirmish banner: the waving cloth is a banner hung from a pole.
   The map sits in the middle (X,Y offset); the margins hold the pole, rings,
   trim, logo and a swallowtail hem. Player choices are fixed lists, no free text. */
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
let cfg={color:0,pattern:1,emblem:0},layer=null,stale=true;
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
  shape(c);c.lineWidth=20;c.strokeStyle=P.t;c.stroke();   // trim (half falls outside the clip)
  c.setLineDash([8,7]);c.lineWidth=2;c.strokeStyle=P.i;c.strokeRect(20,52,W-40,40);c.setLineDash([]);
  c.restore();
  // logo band: ink drop + wordmark, player's emblem on the right
  c.fillStyle=P.i;c.font='400 38px "Bagel Fat One",cursive';c.textAlign='center';c.textBaseline='middle';
  c.fillText('INK SKIRMISH',W/2,74);
  c.fillStyle=P.t;c.save();c.translate(W/2-195,74);emblem(c,0,16);c.restore();
  c.save();c.translate(W/2+195,74);emblem(c,cfg.emblem,16);c.restore();
  c.save();c.translate(150,1024);emblem(c,cfg.emblem,16);c.restore();
  c.save();c.translate(650,1024);emblem(c,cfg.emblem,16);c.restore();
  // pole, cloth loops and rings
  c.fillStyle=P.t;for(let i=0;i<6;i++){const x=W*(i+.5)/6;c.fillRect(x-9,33,18,23)}
  c.lineCap='round';c.strokeStyle='#6b4a2b';c.lineWidth=14;c.beginPath();c.moveTo(10,26);c.lineTo(W-10,26);c.stroke();
  c.strokeStyle='#9a7048';c.lineWidth=4;c.beginPath();c.moveTo(14,23);c.lineTo(W-14,23);c.stroke();
  c.strokeStyle=c.fillStyle='#d9b46a';c.lineWidth=4;
  for(let i=0;i<6;i++){c.beginPath();c.arc(W*(i+.5)/6,34,11,0,7);c.stroke()}
  for(const x of [10,W-10]){c.beginPath();c.arc(x,26,9,0,7);c.fill()}
}
function mount(parent,onchange){
  const st=document.createElement('style');st.textContent='button[aria-pressed=true]{outline:3px solid #ffd23f;outline-offset:1px}';document.head.append(st);
  const b=document.createElement('button');b.textContent='Banner';b.setAttribute('aria-expanded','false');
  const p=document.createElement('div');p.hidden=true;
  p.style.cssText='position:fixed;left:50%;bottom:56px;transform:translateX(-50%);z-index:5;background:var(--sky);color:var(--ink);border:2px solid currentColor;border-radius:14px;padding:10px 12px;max-width:94vw;display:grid;gap:8px;font:700 13px Nunito,sans-serif';
  const sync=()=>p.querySelectorAll('button[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(cfg[x.dataset.k]==x.dataset.i)));
  [['Color',PAL.map(x=>x.n),'color'],['Pattern',PATS,'pattern'],['Emblem',EMBS,'emblem']].forEach(([label,names,k])=>{
    const r=document.createElement('div');r.style.cssText='display:flex;gap:6px;flex-wrap:wrap;align-items:center';r.append(label+': ');
    names.forEach((n,i)=>{
      const o=document.createElement('button');o.textContent=n;o.dataset.k=k;o.dataset.i=i;
      if(k==='color')o.style.cssText='border:2px solid currentColor;border-radius:8px;background:'+PAL[i].c+';color:'+PAL[i].i;
      o.onclick=()=>{cfg[k]=i;try{localStorage.setItem('ink-banner',JSON.stringify(cfg))}catch(e){}stale=true;sync();onchange&&onchange()};
      r.append(o)});
    p.append(r)});
  b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))};
  parent.append(b);document.body.append(p);sync();
}
root.Banner={W,H,X,Y,mount,invalidate(){stale=true},
  paint(ctx){if(stale){build();stale=false}ctx.drawImage(layer,0,0,W,H)}};
})(window);
