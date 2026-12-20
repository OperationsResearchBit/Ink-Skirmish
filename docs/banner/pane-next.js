/* Banner pane: progress toward the closest locked item. */
(function(B){
B.paneNext=function(sec){
  const wal=B.wal;if(!wal.shop||!wal.owned)return;
  let nx=null;
  for(const k of ['color','pattern','emblem','skin'])B.LIST[k].forEach((n,i)=>{
    const p=wal.shop[k][i];
    if(p&&!wal.owned[k].includes(i)){const need=Math.max(p[1]-wal.xp,0)*1000+Math.max(p[0]-wal.coins,0);if(!nx||need<nx.need)nx={n:k+' '+n,p,need}}});
  if(!nx)return;
  const s2=document.createElement('div');s2.append(Object.assign(document.createElement('h4'),{textContent:'Next unlock: '+nx.n}));
  if(nx.p[1])s2.append(B.bar(`XP ${Math.min(wal.xp,nx.p[1])} / ${nx.p[1]}`,wal.xp/nx.p[1],1));
  if(nx.p[0])s2.append(B.bar(`Coins ${Math.min(wal.coins,nx.p[0])} / ${nx.p[0]}`,wal.coins/nx.p[0],1));
  sec.append(s2);
};
})(window.BN);
