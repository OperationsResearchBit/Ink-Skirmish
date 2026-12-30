/* System: UI. The four rows of chips. Tapping buys or equips; offline it only picks what you can use. */
(function(B){
B.paneChips=function(sec){
  const wal=B.wal;
  for(const k of ['color','pattern','emblem','skin']){
    const r=document.createElement('div');r.append(Object.assign(document.createElement('h4'),{textContent:k}));
    const cs=document.createElement('div');cs.className='chips';
    B.LIST[k].forEach((n,i)=>{
      const own=!wal.shop||!wal.owned||B.owns(k,i),p=B.price(k,i);
      const bt=B.chip(k,i,own,p);
      bt.setAttribute('aria-pressed',String(B.cfg[k]===i));
      if(!own&&(!B.live||!p||wal.xp<p[1]||wal.coins<p[0]))bt.disabled=true;
      bt.onclick=()=>{
        if(!wal.shop||!B.live){B.cfg[k]=i;B.stale=true;B.save();B.draw();B.onch&&B.onch();return}
        B.sendFn&&B.sendFn({t:own?'equip':'buy',k,i});
      };
      cs.append(bt)});
    r.append(cs);sec.append(r)}
};
})(window.BN);
