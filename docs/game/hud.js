/* Full-screen skirmish: the battlefield fills the screen; orders and reports live in HTML bars with a slide-up drawer. */
(()=>{
  const css=document.createElement('style');
  css.textContent=HUD_CSS;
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
