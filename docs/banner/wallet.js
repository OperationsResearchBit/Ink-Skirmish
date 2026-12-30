/* System: UI. setWallet: take a server wallet message into local state, then redraw. */
(function(B){
B.setWallet=function(w){
  if(!w)return;const wal=B.wal;B.live=true;
  if(typeof w.coins==='number')wal.coins=w.coins;
  if(typeof w.xp==='number')wal.xp=w.xp;
  if(w.owned)wal.owned=w.owned;
  if(w.shop)wal.shop=w.shop;
  for(const k of ['nick','stats','ach','cheevos'])if(w[k])wal[k]=w[k];
  if(w.earned&&w.earned.length)B.toast(w.earned);
  const b=w.banner;
  if(b&&B.PAL[b.color]&&B.PATS[b.pattern]&&B.EMBS[b.emblem]){B.cfg={color:b.color,pattern:b.pattern,emblem:b.emblem,skin:B.SKN[b.skin]?b.skin:0};B.stale=true;B.save()}
  B.draw();B.onch&&B.onch();
};
})(window.BN);
