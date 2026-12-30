// The Campaign menu names the active set and count, renders that many cards, and switches both ways.
const assert=require('node:assert'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'../../docs/game/'+f),'utf8');
const el=()=>({style:{},kids:[],innerHTML:'',append(...k){this.kids.push(...k)},close(){},remove(){},showModal(){}});
let dialog;
const ctx={campKey:'inkCamp8',campSave:()=>[],drillButton:el,labButton:el,reelButton:el,campPlay(){},
  document:{createElement:t=>{const e=el();if(t==='dialog')dialog=e;return e},body:{append(){}}}};
ctx.campUse=story=>{ctx.CAMP=Array.from({length:story?8:4},()=>({n:'n',t:'t',sp:[1],a:1,d:1,sc:''}));ctx.campKey=story?'inkCamp8':'inkCamp'};
ctx.campUse(true);vm.createContext(ctx);vm.runInContext(read('camp-menu.js'),ctx);
const cards=()=>dialog.kids.filter(k=>k.disabled!==undefined).length;
const toggle=()=>dialog.kids.find(k=>String(k.textContent).startsWith('Switch'));
ctx.campMenu();
for(const [title,n,next] of [['Story Campaign — 8 chapters.',8,'Classic Campaign — 4 missions'],['Classic Campaign — 4 missions.',4,'Story Campaign — 8 chapters'],['Story Campaign — 8 chapters.',8,'Classic Campaign — 4 missions']]){
  assert.ok(dialog.innerHTML.includes(title));assert.strictEqual(cards(),n);assert.ok(toggle().textContent.includes(next));toggle().onclick();
}
assert.ok(read('homeextra.js').includes('8 story chapters · Drawing Drills included.'));
console.log('campaign menu ok');
