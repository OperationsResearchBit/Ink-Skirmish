/* System: UI. Loader. Each page sets INK = {base, mode, extra}; files.js holds the script list. */
function inkLoad(list){
  list.forEach(s=>document.write('<script src="'+INK.base+s+'"><\/script>'));
}
inkLoad(['game/files.js','units/copy-files.js','game/extra-files.js']);
