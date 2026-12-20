/* One choice chip (color, pattern, emblem or skin) with its label or price. */
(function(B){
B.chip=function(k,i,own,p){
  const P=B.PAL[B.cfg.color],b=document.createElement('button');
  b.className='chip'+(own?'':' lock');b.title=B.LIST[k][i];
  b.append(B.mini(40,40,x=>{
    if(k==='color'){x.fillStyle=B.PAL[i].c;x.fillRect(0,0,40,40);x.fillStyle=B.PAL[i].t;x.fillRect(0,0,40,5);x.fillRect(0,35,40,5)}
    else if(k==='skin'){x.fillStyle='#f4e8c8';x.fillRect(0,0,40,40);x.strokeStyle='#d92d20';x.lineWidth=7;x.lineCap=x.lineJoin='round';window.Skins&&Skins.line(x,[[6,32],[14,14],[24,28],[34,8]],i,7)}
    else{x.fillStyle=P.c;x.fillRect(0,0,40,40);
      if(k==='pattern'){x.fillStyle=x.strokeStyle=P.p.replace(/[\d.]+\)$/,'.45)');B.drawPat(x,i,40,40,.45)}
      else{x.fillStyle=P.t;x.translate(20,20);B.emblem(x,i,13)}}}));
  const t=document.createElement('span'),wal=B.wal;
  t.textContent=own?B.LIST[k][i]:p&&wal.xp<p[1]?'🔒 '+p[1]+' XP':p[0]+' coins';
  b.append(t);return b;
};
})(window.BN);
