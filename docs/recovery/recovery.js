/* Recovery code: lets a player restore their coins and XP in a new browser.
   Recovery.mount(footerEl, {restore: code => ...});  Recovery.code = '...';  Recovery.error('message'). Pieces: dialog.js, copy.js. */
(function(root,O){
const R=O.R;
R.mount=(parent,api)=>{
  const b=document.createElement('button');
  b.textContent='Show recovery code';b.style.cssText='border:2px solid currentColor;border-radius:12px;background:transparent;color:inherit;padding:10px;font-weight:900;cursor:pointer';
  b.onclick=()=>{const d=O.dlg;O.shown.textContent=R.code||'Connecting...';O.msg.textContent='';d.showModal?d.showModal():d.setAttribute('open','')};
  parent.appendChild(b);
  O.build();const d=O.dlg;
  d.querySelector('#rc-x').onclick=()=>d.close?d.close():d.removeAttribute('open');
  d.querySelector('#rc-copy').onclick=O.copy;
  d.querySelector('#rc-go').onclick=()=>{O.msg.textContent='Restoring...';api.restore(O.input.value.trim().toUpperCase())};
};
R.set=code=>{R.code=code||'';if(O.shown&&O.dlg.open)O.shown.textContent=R.code};
R.restored=()=>{if(O.msg){O.msg.textContent='Wallet restored.';O.input.value=''}};
R.error=text=>{if(O.msg)O.msg.textContent=text};
root.Recovery=R;
})(window,window.RCV);
