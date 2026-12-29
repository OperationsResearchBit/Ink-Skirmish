/* System: quality. Checks easel copy against the live roster and the 2 KB rule. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.join(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const box={window:{}};vm.createContext(box);
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.js'))){
  assert(fs.statSync(path.join(__dirname,f)).size<=2048,f+' is over 2 KB');
  if(f.startsWith('codex-copy'))vm.runInContext(read('quality/easel/'+f),box);
}
const names=vm.runInContext(read('docs/units/cd.js')+read('docs/units/cm.js')+';DOTS.map(d=>d[0])',box);
assert.deepStrictEqual(Object.keys(box.window.UNIT_COPY).sort(),[...names].sort());
const reel={};vm.createContext(reel);
vm.runInContext(['docs/game/camp-a.js','docs/game/camp-b.js','quality/easel/reel.js'].map(read).join('\n')+
  ";const SCOUT={ad:1,a:2,d:3,'':4};this.pages=CAMP.map((_,i)=>reelPage(i))",reel);
for(const p of reel.pages)assert(p.title&&p.spots&&p.scout&&/^M[\d ]+( L[\d ]+)+$/.test(p.route),'bad reel '+p.title);
console.log('easel ok:',names.length,'units');
