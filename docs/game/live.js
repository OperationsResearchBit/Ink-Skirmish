/* The live layer: the stroke under your finger is painted on its own canvas over the sheet, so drawing never
   repaints the sheet. Once the ink settles (about 1 s after lifting) the stroke joins the sheet. */
const Live=(()=>{
  const cv=document.createElement('canvas'),c=cv.getContext('2d');
  cv.id='live';cv.style.cssText='position:fixed;pointer-events:none;z-index:2';document.body.append(cv);
  let t=null,ink,fed,until,then,fresh=false;
  // While the finger is down, reach ahead to the browser's predicted position so the line stays under it.
  const tip=s=>{if(pen!==s||!s.next)return s;const a=[...s,s.next];a.k=s.k;a.w=[...s.w,s.w.at(-1)];a.bleed=s.bleed;return a};
  const clear=()=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height)};
  const end=()=>{if(!t)return;if(strokes.includes(t))t.bleed=ink.canvas;t=null;clear();refresh()};
  return{
    has:s=>s===t,
    fresh:()=>{const f=fresh;fresh=false;return f}, // lets the first dot reach the screen before the sheet repaints
    begin(s){const wet=!!t;end();t=s;ink=Bleed(s.k==='atk'?[200,35,25]:[35,75,215]);fed=0;then=performance.now();fresh=!wet;refresh()},
    tick(now){
      if(!t)return;
      if(state!=='plan'||!strokes.includes(t)){end();return}
      if(pen===t)until=now+900;else if(now>until){end();return}
      for(;fed<t.length;fed++){ // drop ink along the whole gap, so fast strokes don't bead
        const a=t[Math.max(0,fed-1)],b=t[fed],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4)||1,r=t.k==='atk'?t.w[fed]/2+1:2;
        if(t.k==='atk')for(let j=1;j<=n;j++)ink.drop(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,r);
        else ink.drop(b[0],b[1],r);
      }
      const steps=Math.min(6,Math.floor((now-then)/(1000/60))); // same bleed speed on 60 and 120 Hz screens
      if(steps>0){then=Math.max(then+steps*1000/60,now-50);ink.step(steps)}
      const box=view.getBoundingClientRect(),d=Math.min(devicePixelRatio,2),W=box.width,H=box.height;
      if(cv.width!==(W*d|0)||cv.height!==(H*d|0)){cv.width=W*d;cv.height=H*d}
      Object.assign(cv.style,{left:box.left+'px',top:box.top+'px',width:W+'px',height:H+'px'});
      const s=Math.min(W/(Banner.W+40),H/(Banner.H+24)),ox=(W-Banner.W*s)/2,oy=(H-Banner.H*s)/2;
      clear();c.setTransform(d*s,0,0,d*s,d*(ox+Banner.X*s),d*(oy+Banner.Y*s));
      c.save();c.beginPath();c.rect(30,245,660,500);c.clip();
      c.drawImage(ink.canvas,30,245,660,500);paintStroke(c,tip(t),Banner.skin());c.restore();
      if(pen===t)markerHand(c,...t.at(-1),t.k==='atk'?'#d92d20':'#2f5bea');
    }};
})();
