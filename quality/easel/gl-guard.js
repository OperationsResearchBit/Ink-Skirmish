/* System: UI. Says so when the battlefield cannot draw, instead of leaving a bare desk.
   Hook: add to the load list in docs/game/files.js. Uses no WebGL globals, so it still runs. */
(function(){
  function warn(){
    if(document.getElementById('glwarn'))return;
    const d=document.createElement('div');d.id='glwarn';d.setAttribute('role','alert');
    d.style.cssText='position:fixed;left:16px;right:16px;top:35%;z-index:100000;padding:16px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:16px/1.4 sans-serif;text-align:center';
    d.textContent='This browser could not draw the battlefield. Reload, or open the game in Chrome.';
    document.body.append(d);
  }
  const probe=document.createElement('canvas').getContext('webgl');
  if(!probe)return warn();
  probe.getExtension('WEBGL_lose_context')?.loseContext(); // free the probe's context
  document.getElementById('view')?.addEventListener('webglcontextlost',warn);
})();
