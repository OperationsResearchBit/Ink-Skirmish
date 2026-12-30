/* System: UI. setWallet: take a server wallet message into local state, then redraw. */
(function(B){
/* Accepts numbers and numeric strings; anything else keeps the last good value. */
B.num=v=>{const n=typeof v==='string'&&v.trim()?Number(v):v;return Number.isFinite(n)&&n>=0?Math.floor(n):null};
/* The one level formula. The server sends XP, not a level. */
B.level=xp=>1+Math.floor((B.num(xp)||0)/100);
B.setWallet=function(w){
  if(!w)return;const wal=B.wal;B.live=true;
  for(const k of ['coins','xp']){const n=B.num(w[k]);if(n!==null)wal[k]=n}
  if(w.owned)wal.owned=w.owned;
  if(w.shop)wal.shop=w.shop;
  for(const k of ['nick','stats','ach','cheevos'])if(w[k])wal[k]=w[k];
  if(w.earned&&w.earned.length)B.toast(w.earned);
  const b=w.banner;
  if(b&&B.PAL[b.color]&&B.PATS[b.pattern]&&B.EMBS[b.emblem]){B.cfg={color:b.color,pattern:b.pattern,emblem:b.emblem,skin:B.SKN[b.skin]?b.skin:0};B.stale=true;B.save()}
  B.draw();B.onch&&B.onch();
};
})(window.BN);
