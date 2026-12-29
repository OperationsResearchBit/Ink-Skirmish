/* System: UI. Inside Facebook's in-app browser, offer to open the game in Chrome.
   Hook: add to the load list in docs/game/files.js. */
(function(){
  const ua=navigator.userAgent;
  if(!/FBAN|FBAV|FB_IAB/.test(ua))return;
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:100000;padding:10px 12px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:14px/1.4 sans-serif;text-align:center';
  bar.textContent='Screen looks wrong? Tap ⋮ and open in your browser. ';
  const add=el=>{el.style.cssText='display:inline-block;min-height:44px;line-height:44px;margin:0 8px;font-weight:700;color:#2b2b2b';bar.append(el)};
  if(/Android/.test(ua)){
    const a=document.createElement('a');a.textContent='Open in Chrome';
    a.href='intent://'+location.host+location.pathname+location.search+'#Intent;scheme=https;package=com.android.chrome;end';
    add(a);
  }
  const x=document.createElement('button');x.type='button';x.textContent='Close';x.onclick=()=>bar.remove();add(x);
  document.body.append(bar);
})();
