/* System: UI. mount: attach the Options panes (play, banner, awards, account) and wire the tabs. */
(function(B){
B.mount=function(parent,o){
  B.sendFn=o&&o.send;B.onch=o&&o.onchange;
  if(!B.style){B.style=document.createElement('style');B.style.textContent=B.css;document.head.append(B.style)}
  const P={};for(const n of ['play','banner','army','awards','account'])P[n]=parent.querySelector('#p-'+n);
  const tabs=[...parent.querySelectorAll('.tabs button')];
  tabs.forEach(t=>t.onclick=()=>{tabs.forEach(u=>u.setAttribute('aria-selected',String(u===t)));for(const n in P)P[n].hidden=n!==t.dataset.p});
  const acct=parent.querySelector('#acct');
  B.draw=()=>{
    B.paneAcct(acct);
    const sec=P.banner;sec.textContent='';
    sec.append(B.who(!B.wal.shop?'Connect to the server to unlock more.':B.live?`${B.wal.coins} coins · ${B.wal.xp} XP. Tap to buy or equip.`:'Offline. Picks reset when you reconnect.'));
    B.paneChips(sec);B.paneNext(sec);B.paneAwards(P.awards);
  };
  B.draw();
};
})(window.BN);
