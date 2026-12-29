/* Draft regression check: run with node quality/drafts/units/codex-copy.test.js */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.cwd(),ctx={window:{}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/docs/units/runner-data.js','utf8'),ctx);
for(let i=1;i<=5;i++)vm.runInContext(fs.readFileSync(root+'/quality/drafts/units/codex-copy-'+i+'.js','utf8'),ctx);
const expected=Array.from(vm.runInContext('Object.keys(SIG)',ctx)),actual=Object.keys(ctx.window.UNIT_COPY);
assert.equal(expected.length,37,'expected current signature registry size');
assert.deepEqual(actual.sort(),expected.sort(),'copy keys must exactly match live SIG/UNITS registry');
for(const [name,copy] of Object.entries(ctx.window.UNIT_COPY)){
  assert.equal(copy.length,2,name+' needs tagline and description');
  assert.ok(copy.every(s=>typeof s==='string'&&s.length>0),name+' copy must be non-empty');
}
console.log('Army Codex copy: '+actual.length+' unit entries passed.');
