const a=require('assert'),{resolve,SCENARIOS}=require('./field-lab');
let r=resolve([1,1,0],[0,1,1],[0,0,0],[0,0,1]);
a.equal(r.result,'Victory');a.equal(r.a,2);a.equal(r.b,0);
r=resolve([0,0,0],[0,0,0],[1,0,0],[0,0,0]);a.equal(r.result,'Defeat');
r=resolve([1,0,0],[0,0,0],[0,0,0],[1,0,0]);a.equal(r.result,'Stalemate');
r=resolve([0,0,0],[0,1,0],[0,2,0],[0,0,0]);a.equal(r.theirs[1],true);
a.equal(SCENARIOS.length,3);a.throws(()=>resolve([3,0,0],[0,0,0],[0,0,0],[0,0,0]));
a.throws(()=>resolve([2,1,0],[0,0,0],[0,0,0],[0,0,0]));
console.log('Field Sandbox: 7 assertions passed');
