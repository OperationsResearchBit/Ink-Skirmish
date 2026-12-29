/* System: quality. Field Sandbox rule: Campaign spot counts, ties hold, each plan can be beaten. */
const a=require('assert');
require('../../docs/game/lab-rule.js');
const {PLANS,resolve}=globalThis.FieldLab;
const all=[[2,0,0],[0,2,0],[0,0,2],[1,1,0],[1,0,1],[0,1,1]];
a.equal(PLANS.length,3);
for(const p of PLANS){
  const out=all.flatMap(x=>all.map(y=>resolve(x,y,p)));
  a.ok(out.some(r=>r.result==='Victory'),p.name+' has a counter');
  a.ok(out.some(r=>r.result==='Defeat'),p.name+' can be lost to');
}
const tie=resolve([1,0,1],[0,2,0],PLANS[1]);
a.deepEqual(tie.mine,[false,false,false]);a.deepEqual(tie.theirs,[false,false,false]);a.equal(tie.result,'Stalemate');
a.throws(()=>resolve([1,0,0],[1,1,0],PLANS[0]));a.throws(()=>resolve([3,0,-1],[1,1,0],PLANS[0]));
console.log('sandbox ok');
