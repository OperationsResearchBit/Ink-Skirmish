/* One menu: Radio, My dots and Ability live inside the HUD tray, so the pen ducks them with it. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`#mbar{display:flex;gap:7px;justify-content:center;margin:0 0 8px}
#mbar button{font:900 13px Nunito,sans-serif;color:#2b1a10;background:#fdfaf2;border:2px solid #d4af37;border-radius:10px;padding:8px 14px;min-width:88px;min-height:44px}
#hmore>div:has(#mpanel:not(:empty)) #vault-tray{display:none}
#mpanel{max-height:28vh;overflow:auto;max-width:560px;margin:0 auto 8px}#mpanel p{margin:4px 0}#mpanel #dotpage button{min-height:44px;margin:2px;padding:4px 10px}
#hmore>div:has(#mpanel:not(:empty)) :is(#htext,#hzoom){display:none}
#htab.unread::after{content:'';position:absolute;right:42px;top:6px;width:9px;height:9px;border-radius:50%;background:#b8292f}`;
  document.head.append(css);
  $('hmore').firstElementChild.insertAdjacentHTML('beforeend','<div id="mbar"></div><div id="mpanel"></div>');
  const bar=$('mbar'),panel=$('mpanel'),tab=$('htab');
  let open='',seen=0,was='';
  const radio=()=>{panel.replaceChildren(...log.slice(-8).map(t=>{const p=document.createElement('p');p.textContent=t;return p}));seen=log.length;tab.classList.remove('unread')};
  const close=()=>{open='';panel.replaceChildren()};
  const button=(name,f)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{Sound.tap();f()};bar.append(b)};
  const build=()=>{
    bar.replaceChildren();
    button('Radio',()=>{if(open==='radio')return close();open='radio';radio()});
    if(state==='plan'&&armyOpen())button('Ability',()=>{if(open==='cmd')return close();open='cmd';panel.replaceChildren(cmdPicker(close))});
    button('My dots',()=>{if(open==='dots')return close();open='dots';dotPage(panel,close)});
  };
  const base=render;
  render=function(){
    base();
    if(state!==was){was=state;close();build()}
    if(log.length<seen)seen=0;
    if(open==='radio'){if(log.length!==seen)radio()}else tab.classList.toggle('unread',log.length>seen);
  };
})();
