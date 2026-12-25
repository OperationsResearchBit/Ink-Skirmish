/* Full-screen skirmish: the battlefield fills the screen; orders and reports live in HTML bars with a slide-up drawer. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`.hud{position:fixed;left:0;right:0;z-index:5;display:none;background:#f4e8cb;color:#2b1a10;font:900 14px Nunito,sans-serif;text-align:center;white-space:pre-line}
html.battle #view{background:#e4d6b8}html.battle .hud{display:block}html.battle #gear,html.battle #vault-open{display:none}
#htop{top:0;padding:calc(6px + env(safe-area-inset-top,0px)) 40px 6px;border-bottom:3px solid #b08935}
#hdock{bottom:0;padding:0 8px calc(8px + env(safe-area-inset-bottom,0px));border-radius:18px 18px 0 0;border-top:1.5px solid #6e543c;box-shadow:inset 0 1.5px 0 #fffdf6,0 -2px 6px rgba(43,30,20,.12),0 -10px 26px rgba(36,23,14,.26)}
#hdock #htab{position:absolute;left:50%;transform:translateX(-50%);top:-21px;width:148px;height:44px;border:0;padding:6px 0 0;background:none;touch-action:none;cursor:grab}
#htab svg{position:absolute;left:0;top:0;width:148px;height:23px;z-index:-1}#hdock{isolation:isolate}
#hmore{height:0;overflow:hidden;transition:height 300ms cubic-bezier(.22,1,.36,1)}#hmore.drag{transition:none}
#hmore>div{padding-top:24px}#hmore #vault-tray{position:static;transform:none;visibility:visible;transition:none;max-width:560px;margin:0 auto 8px;border:1px solid #8c7355;border-radius:12px;box-shadow:inset 0 2px 6px rgba(36,23,14,.18)}#hmore #vault-tray[hidden]{display:none}#hmore #vault-tray .top button:last-child{display:none}
#hrow{padding-top:26px}#hdock.open #hrow{padding-top:0}
#opts{box-shadow:inset 0 1.5px 0 #fffdf6,0 -10px 26px rgba(36,23,14,.26)}
#hrow button{min-height:46px;border:2px solid #8a6c43;border-radius:23px;background:#fbf4e0;color:#2b1a10;font-weight:900;flex:1;white-space:pre-line}
#hrow button.on{background:#2b1a10;color:#fff8e6}
#hzoom{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 10px}@media(orientation:landscape){#hzoom{display:none}}
#hrow{display:flex;gap:6px;max-width:560px;margin:auto}@media(prefers-reduced-motion:reduce){#hmore{transition:none}}`;
  document.head.append(css);
  document.body.insertAdjacentHTML('beforeend',`<div class="hud" id="htop"></div><div class="hud" id="hdock"><button id="htab" aria-expanded="false" aria-label="Slide the tray"><svg viewBox="0 0 148 23" aria-hidden="true"><path d="M0,23C22,23 24,1.5 44,1.5H104C124,1.5 126,23 148,23" fill="#f4e8cb" stroke="#6e543c" stroke-width="1.5"/></svg><span>⌃</span></button><div id="hmore"><div><p id="htext"></p><label id="hzoom">Zoom <input type="range" min="1" max="1.4" step="0.05"> <output></output></label></div></div><div id="hrow"></div></div>`);
  const dock=$('hdock'),tab=$('htab');
  const range=document.querySelector('#hzoom input'),out=document.querySelector('#hzoom output');
  const zoom=v=>{window.inkZoom=+v;range.value=v;out.textContent=(+v).toFixed(2)+'x';try{localStorage.setItem('inkZoom',v)}catch(e){}};
  let saved;try{saved=+localStorage.getItem('inkZoom')}catch(e){}
  zoom(saved>=1&&saved<=1.4?saved:1.15);range.oninput=()=>zoom(range.value);
  const more=$('hmore'),inner=more.firstElementChild;
  const units=()=>{const t=$('vault-tray');if(t.parentElement!==inner)inner.prepend(t);if(t.hidden)$('vault-open').click()};
  const open=v=>{if(v)units();dock.classList.toggle('open',v);more.style.height=v?inner.offsetHeight+'px':'0px';tab.querySelector('span').textContent=v?'⌄':'⌃';tab.setAttribute('aria-expanded',v)};
  new ResizeObserver(()=>{if(dock.classList.contains('open')&&!more.classList.contains('drag'))more.style.height=inner.offsetHeight+'px'}).observe(inner);
  let y=null,from=0,moved=false; // the tray follows the finger, then settles open or shut
  tab.onpointerdown=e=>{units();y=e.clientY;from=more.offsetHeight;moved=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointermove=e=>{if(y===null)return;const d=y-e.clientY;if(Math.abs(d)>6)moved=true;if(moved){more.classList.add('drag');dock.classList.add('open');more.style.height=Math.max(0,Math.min(inner.offsetHeight,from+d))+'px'}};
  tab.onpointerup=tab.onpointercancel=e=>{if(y===null)return;const d=y-e.clientY;y=null;more.classList.remove('drag');if(moved)open(Math.abs(d)>40?d>0:from>0)};
  tab.onclick=()=>{if(!moved)open(!dock.classList.contains('open'));moved=false};
  // Peek while drawing: menus duck when a stroke starts and come back when the finger lifts.
  let ducked=null;
  view.addEventListener('pointerdown',e=>{
    if(!pen||pen.id!==e.pointerId)return;
    ducked={id:e.pointerId,reports:dock.classList.contains('open')};
    open(false);
  });
  const back=e=>{
    if(!ducked||e.pointerId!==ducked.id)return;
    if(ducked.reports)open(true);ducked=null;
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
    if(!on){key='';open(false);const t=$('vault-tray');if(t.parentElement!==document.body){t.hidden=true;document.body.append(t)}return}
    const text=(a,b)=>[...sheet.children].filter(e=>e.offsetTop>=a&&e.offsetTop<b&&!e.classList.contains('wax')).map(e=>e.textContent).filter(Boolean).join('\n');
    $('htop').textContent=text(90,240);
    $('htext').textContent=text(750,900);
    const list=[...acts[state](),['Units',()=>open(!dock.classList.contains('open'))],['⚙',()=>$('gear').click()]],k=list.map(a=>a[0]+a[2]).join();
    if(k===key)return; // don't rebuild under a finger
    key=k;
    $('hrow').replaceChildren(...list.map(([n,f,sel])=>{const b=document.createElement('button');b.textContent=n;if(sel)b.className='on';if(n==='⚙'){b.style.flex='0 0 46px';b.setAttribute('aria-label','Options')}b.onclick=()=>{Sound.tap();f()};return b}));
  };
})();
