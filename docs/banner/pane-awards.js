/* Awards pane: every award with its progress bar, unfinished first. */
(function(B){
B.paneAwards=function(aw){
  const wal=B.wal;aw.textContent='';
  if(!(wal.cheevos&&wal.stats)){aw.append(Object.assign(document.createElement('small'),{textContent:'Connect to the server to see awards.'}));return}
  const n=wal.cheevos.filter(c=>wal.ach[c.id]).length;
  aw.append(Object.assign(document.createElement('h4'),{textContent:`Awards ${n} / ${wal.cheevos.length}`}));
  [...wal.cheevos].sort((a,b)=>!!wal.ach[a.id]-!!wal.ach[b.id]).forEach(c=>{
    const have=c.stat==='xp'?wal.xp:wal.stats[c.stat]||0,done=!!wal.ach[c.id],d=document.createElement('div');
    d.className='ach'+(done?' done':'');
    d.innerHTML='<div class="ah"><b></b><span></span></div><small></small><div class="pb thin"><i></i></div>';
    d.querySelector('b').textContent=(done?'✓ ':'')+c.n;
    d.querySelector('span').textContent=done?'done':`${Math.min(have,c.goal)} / ${c.goal} · +${c.coins} coins`;
    d.querySelector('small').textContent=c.d;
    d.querySelector('i').style.width=Math.round(Math.min(1,done?1:have/c.goal)*100)+'%';
    aw.append(d)});
};
})(window.BN);
