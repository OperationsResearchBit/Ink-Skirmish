/* Menu layers: a top command drawer and a Radio Traffic sheet. Both duck while the pen is down. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`.md{position:fixed;left:0;right:0;margin:auto;max-width:520px;z-index:6;display:none;font:900 14px Nunito,sans-serif;color:#2b1a10;text-align:center;transition:transform .25s,opacity .25s}
html.battle .md{display:block}html.penning .md{opacity:0;pointer-events:none;transform:translateY(-24px)}
.md>div{background:#f4e8cb;border:2px solid #b08935;border-radius:12px;padding:8px;max-height:52vh;overflow:auto}.md>div[hidden]{display:none}
.md button{font:inherit;color:inherit;background:#fdfaf2;border:2px solid #6e543c;border-radius:10px;padding:8px 12px;margin:3px}
#mtop{top:calc(78px + env(safe-area-inset-top,0px))}#mrad{bottom:calc(96px + env(safe-area-inset-bottom,0px))}
#mrad p{margin:4px 0}@media(prefers-reduced-motion:reduce){.md{transition:none}}`;
  document.head.append(css);
  document.body.insertAdjacentHTML('beforeend','<div class="md" id="mtop"><div hidden></div><button aria-expanded="false">Commands ▾</button></div><div class="md" id="mrad"><button aria-expanded="false">Radio ▴</button><div hidden></div></div>');
  const [body,cmd]=$('mtop').children,[rbtn,radio]=$('mrad').children;
  let seen=0;
  const show=(el,btn,v)=>{el.hidden=!v;btn.setAttribute('aria-expanded',v)};
  const shut=()=>{show(body,cmd,false);show(radio,rbtn,false)};
  const button=(name,f)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{Sound.tap();f()};return b};
  const main=()=>{
    body.replaceChildren();
    if(state==='plan'){
      body.append(button('Attack',()=>{tool='atk';render();shut()}),button('Defend',()=>{tool='def';render();shut()}));
      if(armyOpen())body.append(button('Ability',()=>body.replaceChildren(cmdPicker(shut))));
    }
    body.append(button('My dots',()=>{shut();dotPage()}));
    body.append(button('Options',()=>{shut();$('gear').click()}));
  };
  cmd.onclick=()=>{const v=body.hidden;shut();if(v){main();show(body,cmd,true)}};
  const fill=()=>{radio.replaceChildren(...log.slice(-8).map(t=>{const p=document.createElement('p');p.textContent=t;return p}));seen=log.length;rbtn.textContent='Radio ▴'};
  rbtn.onclick=()=>{const v=radio.hidden;shut();if(v){fill();show(radio,rbtn,true)}};
  view.addEventListener('pointerdown',e=>{if(pen&&pen.id===e.pointerId){shut();document.documentElement.classList.add('penning')}});
  for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>document.documentElement.classList.remove('penning'));
  addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
  const base=render;let was='';
  render=function(){
    base();
    if(state!==was){was=state;shut()}
    if(log.length<seen)seen=0;
    if(!radio.hidden){if(log.length!==seen)fill()}else rbtn.textContent=log.length>seen?'Radio ▴ ●':'Radio ▴';
  };
})();
