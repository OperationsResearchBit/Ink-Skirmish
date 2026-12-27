/* Loads every script in order, relative to INK.base. Each page sets INK = {base, mode, extra}. */
(function(){
  const pk=(d,a)=>a.map(n=>d+'/'+n+'.js');
  const lib=[...pk('ink-tides',['noise','pixel','ink-tides']),...pk('skins',['skins','crayon','pencil','powder','marker']),
    ...pk('banner',['data','emblem','pattern','body','pole','icon','ui','wallet','css-a','css-b','chip','who','pane-acct','pane-chips','pane-next','pane-awards','mount','banner']),
    ...pk('recovery',['dialog','copy','recovery']),...pk('sound',['core','pen','fx','battle','sound']),...pk('ink-flow',['grid','advect','project','splat','step','hand','reveal','glue'])];
  const game=['dom','state','net','msgs','flags','spots','recap','tutor','paths','blots','guard-readability','battle','battle-slide','battle-behave','battle-crumple','battle-inkhit','battle-facts','battle-spotlight','spotfx','trails','trails-inkdrips','trails-smooth','trails-brush','trails-fogs','trails-drawfog','trails-cmdlevel','trails-drawland','trails-drawmarch','trails-fx_c','trails-fxover','trails-squadshop','home','homeextra','camp-a','camp-b','camp-art','camp-spots','camp-res','camp-play','camp-menu','lessons','play','render','strokes','scribe','preview','fallback','cloth-gl','mesh','frame','pick','dry-quill-fx','nib','bleed','live','tap','stroke-feedback','ink','ring','spotring','desk','drips','card-line','card-orders','card','card-share','fronts','burst','woodland-mini','contrast','hearth-glow','canopy-sight','fog-wash','woodland-board','pixi-wash','playback','drawers','hud','menus','dots','codex','init'].map(n=>'game/'+n+'.js');
  const list=[INK.mode,...(INK.extra||[]),'game/shell.js','game/opts.js','game/export-unity.js',...lib,...['sketch','shapes','tiers','gate','army','cast','squad','builder','face','study1','study2','study3','person','cast-tab','runner','disk','next','link','vault'].map(n=>'units/'+n+'.js'),...game];
  list.forEach(s=>document.write('<script src="'+INK.base+s+'"><\/script>'));
})();
