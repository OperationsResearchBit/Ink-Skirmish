/* Draws the tether and ×2 clasp between linked squads. The server decides who is linked. */
(function(g){
  function draw(c,list,time){ // list: [{link,team,x,y}]
    const seen={};
    for(const u of list){
      if(u.link===undefined)continue;
      const k=u.team+':'+u.link,a=seen[k];if(!a){seen[k]=u;continue}
      const mx=(a.x+u.x)/2,my=(a.y+u.y)/2,sag=Math.sin(time*3.5)*3,rgb=u.team?'31,90,166':'184,41,47';
      c.save();c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(mx,my+sag,u.x,u.y);
      c.strokeStyle=`rgba(${rgb},.22)`;c.lineWidth=7;c.stroke();
      c.strokeStyle=`rgb(${rgb})`;c.lineWidth=2.2;c.setLineDash([6,3]);c.stroke();c.setLineDash([]);
      c.fillStyle='#2b1e14';c.strokeStyle='#d4af37';c.lineWidth=1.6;c.beginPath();c.roundRect(mx-14,my-9,28,18,9);c.fill();c.stroke();
      c.fillStyle='#fdfaf2';c.font='700 10px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('×2',mx,my+.5);c.restore();
    }
  }
  // A small ink knot where the arrows join.
  function knot(c,[x,y]){
    const loops=()=>{c.beginPath();c.ellipse(x,y,10,5,.6,0,7);c.stroke();c.beginPath();c.ellipse(x,y,10,5,-.6,0,7);c.stroke()};
    c.save();c.setLineDash([]);c.strokeStyle='#fdfaf2';c.lineWidth=7;loops();c.strokeStyle='#2b1e14';c.lineWidth=2.6;loops();
    c.fillStyle='#2b1e14';c.beginPath();c.arc(x,y,3.5,0,7);c.fill();c.restore();
  }
  // While planning: faint trails for bot attackers, and a knot wherever a friendly arrow joins another.
  function plan(c,hq,spots,bots,arrows){
    const trails=bots.map(t=>[hq,[spots[t.i].x,spots[t.i].y]]);
    c.save();c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle='rgba(43,30,20,.45)';
    for(const [a,b] of trails){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
    c.restore();
    const goal=p=>{const [x,y]=p[p.length-1];let best=0;spots.forEach((s,i)=>{if(Math.hypot(s.x-x,s.y-y)<Math.hypot(spots[best].x-x,spots[best].y-y))best=i});return best};
    const near=([x,y],p)=>p.slice(1).some((b,n)=>{const a=p[n],dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+u*dx-x,a[1]+u*dy-y)<=30});
    const paths=[...arrows,...trails];
    for(const a of arrows)if(Math.hypot(a[0][0]-hq[0],a[0][1]-hq[1])>90&&paths.some(p=>p!==a&&goal(p)===goal(a)&&near(a[0],p)))knot(c,a[0]);
  }
  // Linked squads share a route, so step them side by side.
  const apart=(orders,o)=>o.link===undefined||o.k!=='atk'?0:orders.filter(x=>x.k==='atk'&&x.team===o.team&&x.link===o.link).indexOf(o)?28:-28;
  g.SquadLinks={draw,knot,plan,apart};
})(window);
