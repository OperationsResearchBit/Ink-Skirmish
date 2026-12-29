/* System: presentation. Field tray height cap, peek contents and Units-first colors. */
(()=>{
  const s=document.createElement('style'),t='#hmore #vault-tray';
  s.textContent=`#htab span{font:900 10px Nunito,sans-serif;white-space:nowrap;letter-spacing:.5px}
#hmore{max-height:42svh;overscroll-behavior:contain}@media(orientation:landscape){#hmore{max-height:48svh}}
#hdock.open #hmore{overflow-y:auto}
${t}{background:#f1dfae;border:2px solid #9a7422}
${t}::before{content:'★ UNITS';display:block;font:900 13px Nunito,sans-serif;color:#2b1a10;border-bottom:3px double #9a7422;margin-bottom:4px}
${t} button{min-height:44px}#hzoom input{min-height:44px}
#hdock[data-state=peek] :is(#mbar,#mpanel,#htext,#hzoom){display:none!important}
#hdock[data-state=peek] #vault-tray:not([hidden]){display:block!important}
#mbar button{border:1px solid #8c7355}
#mbar [data-k=Radio]{background:#dde4e8}#mbar [data-k="My dots"]{background:#dee6d6}#mbar [data-k=Ability]{background:#eedcd6}`;
  document.head.append(s);
  const bar=$('mbar'),tag=()=>{for(const b of bar.children)b.dataset.k=b.textContent};
  new MutationObserver(tag).observe(bar,{childList:true});tag();
})();
