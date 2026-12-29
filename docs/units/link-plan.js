/* System: unit presentation. */
/* System: unit presentation. Draw planned link routes and squad spacing. */
function planLinks(c,hq,spots,bots,arrows){
    const trails=bots.map(t=>[hq,[spots[t.i].x,spots[t.i].y]]);
    c.save();c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle='rgba(43,30,20,.45)';
    for(const [a,b] of trails){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
    c.restore();
    const goal=p=>{const [x,y]=p[p.length-1];let best=0;spots.forEach((s,i)=>{if(Math.hypot(s.x-x,s.y-y)<Math.hypot(spots[best].x-x,spots[best].y-y))best=i});return best};
    const near=([x,y],p)=>p.slice(1).some((b,n)=>{const a=p[n],dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+u*dx-x,a[1]+u*dy-y)<=30});
    const paths=[...arrows,...trails];
    for(const a of arrows)if(Math.hypot(a[0][0]-hq[0],a[0][1]-hq[1])>90&&paths.some(p=>p!==a&&goal(p)===goal(a)&&near(a[0],p)))knotLink(c,a[0]);
  }
  const apartLinks=(orders,o)=>o.link===undefined||o.k!=='atk'?0:orders.filter(x=>x.k==='atk'&&x.team===o.team&&x.link===o.link).indexOf(o)?28:-28;

