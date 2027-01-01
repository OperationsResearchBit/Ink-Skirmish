/* System: UI */
(function(g){
const q=location.search;if(/[?&]safe=1\b/.test(q)||typeof g.fit!=='function')return;
let on=/[?&]landscape=1\b/.test(q),auto=false;try{const v=localStorage.getItem('inkLandscape');auto=!on&&v===null&&!/[?&]rail=off\b/.test(q)&&Math.min(innerWidth,innerHeight)<=500;on=on||auto||v==='1'}catch(e){}
const root=document.documentElement,css=document.createElement('style');
if(auto)root.classList.add('autorail');
css.textContent=LANDSCAPE_CSS;;
document.head.append(css);
const base=g.fit,wide=matchMedia('(orientation:landscape)');
g.fit=function(W,H){
if(!on||!wide.matches||!root.classList.contains('battle'))return base(W,H);
const rail=document.getElementById('htop')?.offsetWidth,d=state==='done',s=Math.min((W-2*rail)/664,H/(d?575:540));
if(!(s>0))return base(W,H);
return{s,sy:s,ox:W/2-(Banner.X+360)*s,oy:H/2-(Banner.Y+(d?500:485))*s};
};
addLandscapeFullscreen(root);
const t=document.createElement('button');t.id='wide';
const show=()=>{css.disabled=!on;const f=document.getElementById('fsbtn');if(f)f.hidden=!on;t.textContent='Landscape layout: '+(on?'on':'off');t.setAttribute('aria-pressed',on)};
document.getElementById('mute')?.after(t);
const q2=document.createElement('button');q2.id='lsbtn';q2.textContent='▭';document.body.append(q2);
const sty=document.createElement('style');sty.textContent='#lsbtn{position:fixed;z-index:8;top:calc(6px + env(safe-area-inset-top));left:calc(52px + env(safe-area-inset-left));width:40px;height:40px;border:2px solid #b08935;border-radius:10px;background:#f4e8cb;color:#2b1a10;font-size:22px}#lsbtn[aria-pressed=true]{background:#d4af37}@media(orientation:portrait){#lsbtn,html.autorail #fsbtn{display:none}}';document.head.append(sty);
const paint=()=>{show();q2.setAttribute('aria-pressed',on);q2.setAttribute('aria-label',t.textContent)};
t.onclick=q2.onclick=()=>{on=!on;try{localStorage.setItem('inkLandscape',on?'1':'0')}catch(e){}paint();dispatchEvent(new Event('resize'))};paint();
})(window);
