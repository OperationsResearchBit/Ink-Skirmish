/* Loads every script in order, relative to INK.base. Each page sets INK = {base, mode, extra}. */
(function(){
  const lib=['ink-tides/ink-tides.js','skins/skins.js','banner/banner.js','recovery/recovery.js','sound/sound.js'];
  const game=['dom','state','net','msgs','flags','spots','recap','tutor','paths','battle','spotfx','home','play','render','strokes','preview','fallback','cloth-gl','mesh','frame','pick','tap','ink','init'].map(n=>'game/'+n+'.js');
  const list=[INK.mode,...(INK.extra||[]),'game/shell.js','game/opts.js',...lib,...game];
  list.forEach(s=>document.write('<script src="'+INK.base+s+'"><\/script>'));
})();
