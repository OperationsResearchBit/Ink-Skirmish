const assert=require('assert'),D=require('../lib/dots');
const w={},p={team:0,orders:{atk:{i:1,link:0}}},a={team:0,name:'Morrow',orders:{atk:{i:1,link:0}}};
for(let n=0;n<60;n++)D.record(w,p,[p,a]);
const d=w.dots.atk;
assert.strictEqual(d.drift.support,10);assert.strictEqual(d.drift.independence,-10);assert.strictEqual(d.bonds.Morrow.progress,100);
assert(D.equip(w,'atk','last_stand'));assert(!D.equip(w,'def','last_stand'));assert(!D.equip(w,'atk','toString'));
console.log('dots pass');
{
  const w={},p={team:0,orders:{atk:{i:1,link:0,style:'charge',hurt:true},def:{i:0,did:true}}},m={team:0,name:'Bravo',orders:{atk:{i:1,link:0,knot:[1,1]}}},e={team:1,orders:{def:{i:1}}};
  const first=D.record(w,p,[p,m,e]);assert.deepStrictEqual(first.map(s=>s.title).sort(),['Anvil & Hammer','Breakthrough','Rallying Bond']);
  D.record(w,p,[p,m,e]);D.record(w,p,[p,m,e]);
  assert(w.dots.atk.labels.includes('Aggressive'));assert(w.dots.def.labels.includes('Steadfast'));assert.strictEqual(w.dots.synergies.breakthrough.n,3);
  console.log('synergy pass');
}
