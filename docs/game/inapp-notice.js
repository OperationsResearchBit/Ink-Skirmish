/* System: UI. In Facebook's built-in browser, tell the player how to open the game outside it. Home screen only. */
(function(){
  const ua=navigator.userAgent;
  if(!/FBAN|FBAV|FB_IAB/.test(ua))return;
  const ios=/iPhone|iPad|iPod/.test(ua),bar=document.createElement('div');
  bar.id='inapp';bar.setAttribute('role','status');
  bar.style.cssText='position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:100000;max-width:520px;margin:0 auto;padding:8px 12px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:600 14px/1.4 Nunito,sans-serif;text-align:center';
  bar.textContent=ios?'For the best game, tap ••• and choose “Open in Safari” or “Open in external browser”.':'For the best game, tap ⋮ and choose “Open in external browser”.';
  const row=document.createElement('div');bar.append(row);
  const add=(el,text)=>{el.textContent=text;el.style.cssText='display:inline-block;min-width:44px;line-height:44px;margin:0 10px;padding:0;border:0;background:none;color:#2b2b2b;font:900 14px Nunito,sans-serif;text-decoration:underline';row.append(el);return el};
  if(/Android/.test(ua))add(document.createElement('a'),'Open in Chrome').href='intent://'+location.host+location.pathname+location.search+'#Intent;scheme=https;package=com.android.chrome;end';
  let closed=false;
  const x=add(document.createElement('button'),'Close');x.type='button';x.onclick=()=>{closed=true;bar.remove()};
  document.body.append(bar);
  setInterval(()=>{if(!closed&&typeof state==='string')bar.hidden=state!=='home'},300);
})();
