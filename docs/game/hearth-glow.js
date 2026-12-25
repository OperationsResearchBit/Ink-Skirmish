/* Campfire glow at HQ, and gold leaf with embers on Tier III squads. Looks only. */
(function(g){
  const embers=[];let last=0;
  const spawn=(x,y,s)=>{if(embers.length>90)embers.shift();embers.push({x:x+(Math.random()-.5)*s,y:y+(Math.random()-.5)*s,vx:(Math.random()-.5)*8,vy:-10-Math.random()*14,r:1.4+Math.random()*1.8,life:1})};
  const glow=(c,x,y,r0,r1,stops)=>{const s=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(([o,col])=>s.addColorStop(o,col));c.fillStyle=s;c.beginPath();c.arc(x,y,r1,0,7);c.fill()};
  function citadel(c,x,y,t){
    const f=1+Math.sin(t*7.5)*.05+Math.cos(t*13)*.03;c.save();
    glow(c,x,y,8,88*f,[[0,'rgba(255,196,77,.42)'],[.55,'rgba(218,165,32,.16)'],[1,'rgba(253,250,242,0)']]);
    c.strokeStyle='rgba(212,175,55,.75)';c.lineWidth=1.8;c.setLineDash([4,4]);c.beginPath();c.arc(x,y,34*f,0,7);c.stroke();c.restore();
    if(t&&Math.random()<.35)spawn(x,y-6,22);
  }
  function gold(c,x,y,team,t){
    const r=34,ink=team?'rgba(31,90,166,.36)':'rgba(184,41,47,.36)';c.save();
    glow(c,x,y,r*.5,r*1.55,[[0,'rgba(245,194,66,.48)'],[.6,ink],[1,'rgba(253,250,242,0)']]);
    c.strokeStyle='#d4af37';c.lineWidth=2.6;c.beginPath();c.arc(x,y,r+2,0,7);c.stroke();c.fillStyle='#f5c242';
    for(const a of[t*2.4,t*2.4+Math.PI]){c.beginPath();c.arc(x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6),2.2,0,7);c.fill()}
    c.restore();if(t&&Math.random()<.18)spawn(x,y,r);
  }
  function drawEmbers(c,t){
    const dt=Math.min(.05,Math.max(0,t-last));last=t;c.save();
    for(let i=embers.length-1;i>=0;i--){const e=embers[i];e.x+=e.vx*dt;e.y+=e.vy*dt;e.life-=dt*.85;
      if(e.life<=0){embers.splice(i,1);continue}
      c.globalAlpha=e.life;c.fillStyle='#f5b041';c.beginPath();c.arc(e.x,e.y,e.r,0,7);c.fill()}
    c.restore();
  }
  g.CitadelHearth={citadel,gold,embers:drawEmbers};
})(window);
