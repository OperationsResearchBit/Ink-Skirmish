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
#hdock[data-state=peek] #vault-tray .top{display:none}#hdock[data-state=peek] #vault-tray .card{padding:3px}
#hdock[data-state=peek] #vault-tray .card>:first-child{display:block;width:30px!important;height:30px!important;margin:auto}
#hrow{padding-top:26px}#hdock.open #hrow{padding-top:8px}
#opts{box-shadow:inset 0 1.5px 0 #fffdf6,0 -10px 26px rgba(36,23,14,.26)}
#hrow button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;height:52px;min-width:0;flex:1;padding:0;border:2.5px solid var(--tone,#6e543c);border-radius:14px;background:var(--pale,#fdfaf2);color:var(--tone,#2b1e14);box-shadow:inset 0 0 0 1.5px #fffdf6,0 4px 0 rgba(43,30,20,.22);font:bold 12px Georgia,serif;letter-spacing:.6px;text-transform:uppercase}
#hrow svg{width:24px;height:24px}#hrow button.atk{--tone:#b8292f}#hrow button.def{--tone:#1f5aa6}#hrow button.ready{--tone:#fdfaf2;--pale:#2b1e14;border-color:#d4af37;box-shadow:inset 0 0 0 1.5px #e3c565,0 5px 0 rgba(43,30,20,.28)}
#hrow button.side{flex:0 0 48px;height:48px;background:#f9f3e4;font-size:9px}
#hrow button.on{background:var(--tone);color:#fdfaf2}
#hrow button.atk.on,#hrow button.def.on{position:relative;transform:translateY(-6px);height:60px;padding-bottom:9px;box-shadow:0 0 0 2px #d4af37,0 7px 0 rgba(43,30,20,.28)}
#hrow button.atk.on::after,#hrow button.def.on::after{content:'';position:absolute;left:12%;right:12%;bottom:3px;height:11px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M3 8Q45 3 90 6M82 2l12 4-11 5' fill='none' stroke='%23fdfaf2' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;animation:inkdraw .45s ease-out both}
#hrow button.def.on::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M5 6H95M10 2v8M90 2v8' fill='none' stroke='%23fdfaf2' stroke-width='2.8' stroke-linecap='round'/%3E%3C/svg%3E");animation-name:inkpress}
@keyframes inkdraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes inkpress{from{clip-path:inset(0 50%)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){#hrow button.on::after{animation:none!important}}
#hzoom{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 10px}@media(orientation:landscape){#hzoom{display:none}}
#hrow{display:flex;gap:7px;padding-bottom:5px;max-width:560px;margin:auto}@media(prefers-reduced-motion:reduce){#hmore{transition:none}}`;
  document.head.append(css);
  document.body.insertAdjacentHTML('beforeend',`<div class="hud" id="htop"></div><div class="hud" id="hdock"><button id="htab" aria-expanded="false" aria-label="Slide the tray"><svg viewBox="0 0 148 23" aria-hidden="true"><path d="M0,23C22,23 24,1.5 44,1.5H104C124,1.5 126,23 148,23" fill="#f4e8cb" stroke="#6e543c" stroke-width="1.5"/></svg><span>⌃</span></button><div id="hmore"><div><p id="htext"></p><label id="hzoom">Zoom <input type="range" min="1" max="1.4" step="0.05"> <output></output></label></div></div><div id="hrow"></div></div>`);
  const dock=$('hdock'),tab=$('htab');
  const range=document.querySelector('#hzoom input'),out=document.querySelector('#hzoom output');
  const zoom=v=>{window.inkZoom=+v;range.value=v;out.textContent=(+v).toFixed(2)+'x';try{localStorage.setItem('inkZoom',v)}catch(e){}};
  let saved;try{saved=+localStorage.getItem('inkZoom')}catch(e){}
  zoom(saved>=1&&saved<=1.4?saved:1.15);range.oninput=()=>zoom(range.value);
  const more=$('hmore'),inner=more.firstElementChild;
  const units=()=>{const t=$('vault-tray');if(t.parentElement!==inner)inner.prepend(t);if(t.hidden)$('vault-open').click()};
  // Three states: collapsed, peek (units only) and expanded (units, reports, zoom).
  let at='collapsed';
  const heights=()=>({collapsed:0,peek:Math.min(inner.offsetHeight,24+$('vault-tray').offsetHeight+8),expanded:inner.offsetHeight});
  const set=v=>{if(v!=='collapsed'){units();$('opts').hidden=true}at=v;inner.inert=v==='collapsed';dock.classList.toggle('open',v!=='collapsed');dock.dataset.state=v;more.style.height=heights()[v]+'px';tab.querySelector('span').textContent=v==='expanded'?'⌄':'⌃';tab.setAttribute('aria-expanded',v==='expanded')};
  new ResizeObserver(()=>{if(at!=='collapsed'&&!more.classList.contains('drag'))more.style.height=heights()[at]+'px'}).observe(inner);
  let y=null,from=0,moved=false; // the tray follows the finger; a short swipe stops at peek, a long one goes all the way
  tab.onpointerdown=e=>{units();y=e.clientY;from=more.offsetHeight;moved=false;tab.setPointerCapture(e.pointerId)};
  tab.onpointermove=e=>{if(y===null)return;const d=y-e.clientY;if(Math.abs(d)>6)moved=true;if(moved){more.classList.add('drag');dock.classList.add('open');more.style.height=Math.max(0,Math.min(inner.offsetHeight,from+d))+'px'}};
  tab.onpointerup=tab.onpointercancel=e=>{if(y===null)return;const d=y-e.clientY;y=null;more.classList.remove('drag');if(moved)set(Math.abs(d)<25?at:Math.abs(d)<=80?'peek':d>0?'expanded':'collapsed')};
  tab.onclick=()=>{if(!moved)set(at==='expanded'?'collapsed':'expanded');moved=false};
  // Peek while drawing: menus duck when a stroke starts and come back when the finger lifts.
  let ducked=null;
  view.addEventListener('pointerdown',e=>{
    if(!pen||pen.id!==e.pointerId)return;
    ducked={id:e.pointerId,was:at};
    set('collapsed');$('opts').hidden=true;
  });
  const back=e=>{
    if(!ducked||e.pointerId!==ducked.id)return;
    if(ducked.was!=='collapsed')set('peek');ducked=null; // never reopen fully after a stroke
  };
  addEventListener('pointerup',back);addEventListener('pointercancel',back);
  // Button emblems: crossed swords, wax check, heraldic shield.
  const svg=d=>`<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
  const ART={
    Attack:svg('<circle cx="16" cy="16" r="15" fill="#b8292f" stroke="#fdfaf2" stroke-width="1.5"/><path d="M9 9L23 23M23 9L9 23M8 19l5 5M24 19l-5 5" stroke="#fdfaf2" stroke-width="2.2" stroke-linecap="round"/>'),
    Ready:svg('<circle cx="16" cy="16" r="15" fill="#d4af37"/><path d="M9 16l5 5 10-11" fill="none" stroke="#2b1e14" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
    Defend:svg('<path d="M16 2l13 5v9c0 8-13 15-13 15S3 24 3 16V7z" fill="#1f5aa6" stroke="#fdfaf2" stroke-width="1.5"/><path d="M16 7v18M9 13h14" stroke="#fdfaf2" stroke-width="2"/>'),
    Units:svg('<path d="M16 8l11 15H5z" fill="#2b1e14"/>'),
    '⚙':'<span style="font-size:22px">⚙</span>'};
  const acts={
    plan:()=>[['Attack',()=>{tool='atk';render()},tool==='atk'],['Ready',()=>{if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})}],['Defend',()=>{tool='def';render()},tool==='def']],
    radio:()=>[],
    done:()=>[['Play again',play],['Share',cardShare],['Home',()=>{state='home';battle=null;strokes=[];allies={};render()}]]};
  let key='',phase='';
  const base=render;
  render=function(){
    base();
    if(state!=='plan'&&$('ostrip'))$('ostrip').hidden=true; // planning is over
    if(state==='radio'&&phase!=='radio')set('collapsed'); // battle starts: clear the view
    phase=state;
    const on=state in acts;
    document.documentElement.classList.toggle('battle',on);
    if(!on){key='';set('collapsed');const t=$('vault-tray');if(t.parentElement!==document.body){t.hidden=true;document.body.append(t)}return}
    const text=(a,b)=>[...sheet.children].filter(e=>e.offsetTop>=a&&e.offsetTop<b&&!e.classList.contains('wax')).map(e=>e.textContent).filter(Boolean).join('\n');
    $('htop').textContent=text(90,240);
    $('htext').textContent=text(750,900);
    const list=[...acts[state](),['Units',()=>set(at==='collapsed'?'peek':'collapsed')],['⚙',()=>{set('collapsed');$('gear').click()}]],k=list.map(a=>a[0]+a[2]).join();
    if(k===key)return; // don't rebuild under a finger
    key=k;
    $('hrow').replaceChildren(...[...list.filter(a=>a[0]==='Units'),...list.filter(a=>a[0]!=='Units')].map(([n,f,sel])=>{
      const b=document.createElement('button'),side=n==='Units'||n==='⚙';
      b.innerHTML=(ART[n]||'')+(n==='⚙'?'':`<span>${n}</span>`);
      b.className=(side?'side':{Attack:'atk',Defend:'def',Ready:'ready'}[n]||'')+(sel?' on':'');
      if(n==='⚙')b.setAttribute('aria-label','Options');
      b.onclick=()=>{Sound.tap();f()};return b}));
  };
})();
