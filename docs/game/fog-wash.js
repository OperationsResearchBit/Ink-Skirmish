/* Team-tinted ink fog with "heard" contacts. Draws only the contacts it is given. */
(function(g){
  let buf,b;
  function render(c,{width:w,height:h,enemyTeam,friendlyUnits=[],heardContacts=[],trees=[],timeSec=0}){
    if(!buf){buf=document.createElement('canvas');b=buf.getContext('2d')}
    if(buf.width!==w||buf.height!==h){buf.width=w;buf.height=h}
    const fog=enemyTeam==='red'?'168,36,42':'28,78,148',dot=enemyTeam==='red'?'195,28,36':'24,92,185';
    b.save();b.clearRect(0,0,w,h);b.fillStyle=`rgba(${fog},.34)`;b.fillRect(0,0,w,h);b.globalCompositeOperation='destination-out';
    for(const f of friendlyUnits){
      const r=f.sightRadius||135,g=b.createRadialGradient(f.x,f.y,r*.5,f.x,f.y,r);
      g.addColorStop(0,'#000');g.addColorStop(.75,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');
      b.fillStyle=g;b.beginPath();b.arc(f.x,f.y,r,0,7);b.fill();
    }
    b.globalCompositeOperation='source-over';b.fillStyle=`rgba(${fog},.3)`;
    for(const v of friendlyUnits)for(const t of trees)CanopySight.shadow(b,v,t);
    b.restore();c.save();c.drawImage(buf,0,0);
    heardContacts.forEach((e,j)=>{
      const x=e.heardX,y=e.heardY;if(!Number.isFinite(x)||!Number.isFinite(y))return;
      const blot=c.createRadialGradient(x,y,2,x,y,26);
      blot.addColorStop(0,`rgba(${dot},.65)`);blot.addColorStop(.55,`rgba(${dot},.28)`);blot.addColorStop(1,`rgba(${dot},0)`);
      c.fillStyle=blot;c.beginPath();c.arc(x,y,26,0,7);c.fill();
      const p=(timeSec*.9+j*.37)%1;c.strokeStyle=`rgba(${dot},${.55*(1-p)})`;c.lineWidth=1.6;c.beginPath();c.arc(x,y,10+p*26,0,7);c.stroke();
    });
    c.restore();
  }
  g.TeamInkFog={render};
})(window);
