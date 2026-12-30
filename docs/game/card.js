/* Share card: a 1080 square, whiteboard marker style. Everything is gray except the spots that were taken,
   which keep the winner's colour. Returns a canvas. Needs battle, gain, side, SPOTS. */
function cardMake(){
  const c=document.createElement('canvas');c.width=c.height=1080;
  const g=c.getContext('2d'),M=p=>[p[0]*1.5,(p[1]-245)*1.5+250],INK='#3a3a3a',col=['#d92d20','#2f5bea'];
  g.fillStyle='#fbf8f1';g.fillRect(0,0,1080,1080);
  g.strokeStyle=g.fillStyle=INK;g.textAlign='center';
  g.font="68px 'Permanent Marker',cursive,sans-serif";g.fillText(gain.title,540,115);
  g.font="900 32px Nunito,sans-serif";
  g.fillText(`${battle.took[side].filter(Boolean).length} of 3 spots taken`,540,170);
  g.font="900 26px Nunito,sans-serif";g.fillText('Bold lines: your team. Faded: opponent.',540,220);
  cardLine(g,[[45,250],[1035,250],[1035,1000],[45,1000],[45,250]],5,3);
  SPOTS.forEach((s,i)=>{
    const [x,y]=M([s.x,s.y]),w=[0,1].filter(k=>battle.took[k][i]);
    w.forEach((k,n)=>{
      const cx=x+(w.length>1?(n?50:-50):0),ring=Array.from({length:25},(_,a)=>[cx+Math.cos(a*.2618)*(96+Math.sin(a*2+i+k)*9),y+Math.sin(a*.2618)*(80+Math.sin(a*2+i+k)*9)]);
      g.beginPath();ring.forEach(([px,py],a)=>a?g.lineTo(px,py):g.moveTo(px,py));
      g.globalAlpha=.35;g.fillStyle=col[k];g.fill();g.globalAlpha=1;g.strokeStyle=col[k];cardLine(g,ring,5,i+k);
    });
    g.strokeStyle=g.fillStyle=INK;
    cardLine(g,ringPts(x,y,40,32),5,i);
    g.font="900 34px Nunito,sans-serif";g.lineWidth=12;g.strokeStyle='#fbf8f1';g.strokeText(s.n,x,y+138);g.fillText(s.n,x,y+138);
  });
  cardOrders(g,M);
  g.font="900 26px Nunito,sans-serif";g.fillText('HQ',...M([360,722]));
  g.fillText('Ink Skirmish: draw your battle plan',540,1048);
  return c;
}
