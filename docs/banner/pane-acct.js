/* System: UI. Account pane: who you are and the recovery code reminder. */
(function(B){
B.paneAcct=function(acct){
  const wal=B.wal;
  acct.textContent='';acct.append(B.who(`Level ${B.level(wal.xp)} · ${wal.coins} coins · ${wal.xp} XP`));
  const tip=document.createElement('small');tip.style.marginTop='8px';
  tip.textContent='Your recovery code brings back your painter name, coins, XP, banner and awards. Save it somewhere safe.';acct.append(tip);
};
})(window.BN);
