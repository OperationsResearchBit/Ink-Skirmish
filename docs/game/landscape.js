/* System: UI */
(function(g){
const q=location.search;if(/[?&]safe=1\b/.test(q)||typeof g.fit!=='function')return;
let on=/[?&]landscape=1\b/.test(q);try{on=on||localStorage.getItem('inkLandscape')==='1'}catch(e){}
const root=document.documentElement,css=document.createElement('style');
css.textContent=`@media(orientation:landscape){
#htop,#hdock{top:0;bottom:0;box-sizing:border-box;width:calc(clamp(96px,13vw,210px) + max(env(safe-area-inset-left),env(safe-area-inset-right)));overflow:hidden auto}
#htop{right:auto;border:0;border-right:3px solid #b08935;padding:52px 6px 8px max(6px,env(safe-area-inset-left));font-size:clamp(12px,1.9vh,17px)}
#hdock{left:auto;border-radius:0;border:0;border-left:3px solid #b08935;padding:8px max(8px,env(safe-area-inset-right)) 8px 8px;display:none}
html.battle #hdock{display:flex;flex-direction:column;justify-content:center}
#hdock #htab{display:none}
#hrow,#hdock.open #hrow{flex-direction:column;padding:0;margin:0;width:100%;gap:10px;flex:none}
#hrow button,#hrow button.side{flex:none;width:100%}
#hdock.open{width:min(330px,60vw);justify-content:flex-start}
#hmore{flex:none}}
#fsbtn{position:fixed;z-index:8;top:calc(6px + env(safe-area-inset-top));left:calc(6px + env(safe-area-inset-left));width:40px;height:40px;border:2px solid #b08935;border-radius:10px;background:#f4e8cb;color:#2b1a10;font-size:20px}
@media(orientation:portrait){#fsbtn{left:auto;right:6px}}`;
document.head.append(css);
const base=g.fit,wide=matchMedia('(orientation:landscape)');
g.fit=function(W,H){
if(!on||!wide.matches||!root.classList.contains('battle'))return base(W,H);
const rail=document.getElementById('htop')?.offsetWidth,s=Math.min((W-2*rail)/664,H/540);
if(!(s>0))return base(W,H);
return{s,sy:s,ox:W/2-(Banner.X+360)*s,oy:H/2-(Banner.Y+485)*s};
};
if(root.requestFullscreen&&document.fullscreenEnabled){
const b=document.createElement('button');b.id='fsbtn';b.textContent='⛶';b.setAttribute('aria-label','Fullscreen');
b.onclick=()=>(document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()).catch(()=>{});
document.body.append(b);
}
const t=document.createElement('button');t.id='wide';
const show=()=>{css.disabled=!on;const f=document.getElementById('fsbtn');if(f)f.hidden=!on;t.textContent='Landscape layout: '+(on?'on':'off');t.setAttribute('aria-pressed',on)};
t.onclick=()=>{on=!on;try{localStorage.setItem('inkLandscape',on?'1':'0')}catch(e){}show();dispatchEvent(new Event('resize'))};
document.getElementById('mute')?.after(t);
const q2=document.createElement('button');q2.id='lsbtn';q2.textContent='▭';q2.onclick=t.onclick;document.body.append(q2);
const sty=document.createElement('style');sty.textContent='#lsbtn{position:fixed;z-index:8;top:calc(6px + env(safe-area-inset-top));left:calc(52px + env(safe-area-inset-left));width:40px;height:40px;border:2px solid #b08935;border-radius:10px;background:#f4e8cb;color:#2b1a10;font-size:22px}#lsbtn[aria-pressed=true]{background:#d4af37}@media(orientation:portrait){#lsbtn{display:none}}';document.head.append(sty);
const paint=()=>{show();q2.setAttribute('aria-pressed',on);q2.setAttribute('aria-label',t.textContent)};
t.onclick=q2.onclick=()=>{on=!on;try{localStorage.setItem('inkLandscape',on?'1':'0')}catch(e){}paint();dispatchEvent(new Event('resize'))};paint();
})(window);
