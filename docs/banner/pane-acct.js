/* Account pane: who you are and the recovery code reminder. */
(function(B){
B.paneAcct=function(acct){
  const wal=B.wal;
  acct.textContent='';acct.append(B.who(`Level ${1+Math.floor(wal.xp/100)} · ${wal.coins} coins · ${wal.xp} XP`));
  const tip=document.createElement('small');tip.style.marginTop='8px';
  tip.textContent='Your recovery code brings back your painter name, coins, XP, banner and awards. Save it somewhere safe.';acct.append(tip);
};
})(window.BN);
