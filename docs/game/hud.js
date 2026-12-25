/* Full-screen skirmish: the battlefield fills the screen; orders and reports live in HTML bars with a slide-up drawer. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`.hud{position:fixed;left:0;right:0;z-index:5;display:none;background:#f4e8cb;color:#2b1a10;font:900 14px Nunito,sans-serif;text-align:center;white-space:pre-line}
html.battle #view{background:#e4d6b8}html.battle .hud{display:block}html.battle #gear,html.battle #vault-open{display:none}
#htop{top:0;padding:calc(6px + env(safe-area-inset-top,0px)) 40px 6px;border-bottom:3px solid #b08935}
#hdock{bottom:0;padding:0 8px calc(8px + env(safe-area-inset-bottom,0px));border-top:3px solid #b08935}
#hdock button{min-height:46px;border:2px solid #8a6c43;border-radius:23px;background:#fbf4e0;color:#2b1a10;font-weight:900;flex:1;white-space:pre-line}
#hdock button.on{background:#2b1a10;color:#fff8e6}
#hzoom{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 10px}@media(orientation:landscape){#hzoom{display:none}}
#vault-tray.peek:not([hidden]){transform:translateY(calc(100% - 44px));transition-duration:120ms;pointer-events:none}
#hrow{display:flex;gap:6px;max-width:560px;margin:auto}#hmore{display:grid;grid-template-rows:0fr;transition:grid-template-rows .25s}#hmore>div{overflow:hidden}
#hdock.open #hmore{grid-template-rows:1fr}#hdock #htab{display:block;width:100%;min-height:30px;border:0;background:none}
@media(prefers-reduced-motion:reduce){#hmore{transition:none}}`;
  document.head.append(css);
  document.body.insertAdjacentHTML('beforeend',`<div class="hud" id="htop"></div><div class="hud" id="hdock"><button id="htab" aria-expanded="false">▲ Reports</button><div id="hmore"><div><p id="htext"></p><label id="hzoom">Zoom <input type="range" min="1" max="1.4" step="0.05"> <output></output></label></div></div><div id="hrow"></div></div>`);
  const dock=$('hdock'),tab=$('htab');
  const range=document.querySelector('#hzoom input'),out=document.querySelector('#hzoom output');
  const zoom=v=>{window.inkZoom=+v;range.value=v;out.textContent=(+v).toFixed(2)+'x';try{localStorage.setItem('inkZoom',v)}catch(e){}};
  let saved;try{saved=+localStorage.getItem('inkZoom')}catch(e){}
  zoom(saved>=1&&saved<=1.4?saved:1.15);range.oninput=()=>zoom(range.value);
  const open=v=>{dock.classList.toggle('open',v);tab.textContent=v?'▼ Close':'▲ Reports';tab.setAttribute('aria-expanded',v)};
  let y=null,swiped=false;
  tab.onpointerdown=e=>{y=e.clientY;swiped=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointerup=e=>{const d=e.clientY-y;if(Math.abs(d)>20){swiped=true;open(d<0)}};
  tab.onclick=()=>{if(!swiped)open(!dock.classList.contains('open'));swiped=false};
  // Peek while drawing: menus duck when a stroke starts and come back when the finger lifts.
  let ducked=null;
  view.addEventListener('pointerdown',e=>{
    if(!pen||pen.id!==e.pointerId)return;
    ducked={id:e.pointerId,reports:dock.classList.contains('open')};
    open(false);$('vault-tray').classList.add('peek');
  });
  const back=e=>{
    if(!ducked||e.pointerId!==ducked.id)return;
    $('vault-tray').classList.remove('peek');if(ducked.reports)open(true);ducked=null;
  };
  addEventListener('pointerup',back);addEventListener('pointercancel',back);
  const acts={
    plan:()=>[['Attack',()=>{tool='atk';render()},tool==='atk'],['Ready',()=>{if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})}],['Defend',()=>{tool='def';render()},tool==='def']],
    radio:()=>[],
    done:()=>[['Play again',play],['Share',cardShare],['Home',()=>{state='home';battle=null;strokes=[];allies={};render()}]]};
  let key='';
  const base=render;
  render=function(){
    base();
    const on=state in acts;
    document.documentElement.classList.toggle('battle',on);
    if(!on){key='';open(false);return}
    const text=(a,b)=>[...sheet.children].filter(e=>e.offsetTop>=a&&e.offsetTop<b&&!e.classList.contains('wax')).map(e=>e.textContent).filter(Boolean).join('\n');
    $('htop').textContent=text(90,240);
    $('htext').textContent=text(750,900);
    const list=[...acts[state](),['Units',()=>$('vault-open').click()],['⚙',()=>$('gear').click()]],k=list.map(a=>a[0]+a[2]).join();
    if(k===key)return; // don't rebuild under a finger
    key=k;
    $('hrow').replaceChildren(...list.map(([n,f,sel])=>{const b=document.createElement('button');b.textContent=n;if(sel)b.className='on';if(n==='⚙'){b.style.flex='0 0 46px';b.setAttribute('aria-label','Options')}b.onclick=()=>{Sound.tap();f()};return b}));
  };
})();
