/* System: UI. On-screen frame timing for phone checks, only with ?perf=1 (EAS-039). Reads only. */
(()=>{
if(new URLSearchParams(location.search).get('perf')!=='1')return;
const box=document.createElement('div');
box.style.cssText='position:fixed;left:4px;bottom:calc(200px + env(safe-area-inset-bottom,0px));z-index:99;padding:4px 6px;background:#2b1a10;color:#fdf6e6;font:12px monospace;pointer-events:none';
document.body.append(box);
let last=0,gaps=[];
const tick=t=>{
  if(last&&t-last<1000)gaps.push(t-last);
  last=t;
  if(gaps.length>=120){
    const s=gaps.sort((a,b)=>a-b),mid=s[60],p95=s[113];
    box.textContent=`frame ${mid.toFixed(1)} ms, slow ${p95.toFixed(1)} ms`;gaps=[];
  }
  requestAnimationFrame(tick);
};
box.textContent='measuring…';requestAnimationFrame(tick);
})();
