/* System: quality. Live Army shelf copy: loaders, 32-dot coverage, safe fallback (from the design draft). */
const test=require('node:test'),a=require('assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const read=f=>fs.readFileSync(path.join(__dirname,'../../docs',f),'utf8');
const node=()=>({style:{},children:[],append(...n){this.children.push(...n)}});
const box={window:{},document:{createElement:node}};vm.createContext(box);
for(const f of ['cd','cm','codex-copy-1','codex-copy-2','codex-copy-3','codex-copy-4','inspect-copy'])vm.runInContext(read('units/'+f+'.js'),box);
test('loaders include the description scripts',()=>{
  a.match(read('game/boot.js'),/units\/copy-files\.js/);
  for(const f of ['codex-copy-1','codex-copy-2','codex-copy-3','codex-copy-4','inspect-copy'])a.ok(read('units/copy-files.js').includes(f),f);
  a.match(read('units/army-shelf.js'),/unitBlurb\(u\.n\)/);
});
test('copy covers exactly the 32 dots',()=>{
  const names=JSON.parse(vm.runInContext('JSON.stringify(DOTS.map(r=>r[0]))',box)),copy=box.window.UNIT_COPY;
  a.equal(names.length,32);a.deepEqual(Object.keys(copy).sort(),[...names].sort());
  for(const n of names)a.ok(copy[n].length===2&&copy[n].every(v=>typeof v==='string'&&v),n);
});
test('known names render two lines; unknown render none',()=>{
  a.deepEqual(box.unitBlurb('Ink').children.map(c=>c.textContent),[...box.window.UNIT_COPY.Ink]);
  a.equal(box.unitBlurb('Future Unit').children.length,0);
});
