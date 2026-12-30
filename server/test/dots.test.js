const assert=require('assert'),D=require('../lib/dots');
const w={},p={team:0,orders:{atk:{i:1,link:0}}},a={team:0,name:'Morrow',orders:{atk:{i:1,link:0}}};
for(let n=0;n<60;n++)D.record(w,p,[p,a]);
const d=w.dots.atk;
assert.strictEqual(d.drift.support,10);assert.strictEqual(d.drift.independence,-10);assert.strictEqual(d.bonds.Morrow.progress,100);
assert(D.equip(w,'atk','last_stand'));assert(!D.equip(w,'def','last_stand'));assert(!D.equip(w,'atk','toString'));
console.log('dots pass');
{
  const w={},p={team:0,orders:{atk:{i:1,link:0,style:'charge',hurt:true},def:{i:0,did:true}}},m={team:0,name:'Bravo',orders:{atk:{i:1,link:0,knot:[1,1]}}},e={team:1,orders:{def:{i:1}}};
  const first=D.record(w,p,[p,m,e]);assert.deepStrictEqual(first.map(s=>s.title),['???','???','???']);
  assert.strictEqual(D.record(w,p,[p,m,e]).length,0);
  assert.deepStrictEqual(D.record(w,p,[p,m,e]).map(s=>s.title).sort(),['Anvil & Hammer','Breakthrough','Rallying Bond']);
  assert(w.dots.atk.labels.includes('Aggressive'));assert(w.dots.def.labels.includes('Steadfast'));assert.strictEqual(w.dots.synergies.breakthrough.n,3);
  console.log('synergy pass');
}
{
  const W={t:{dots:{synergies:{breakthrough:{n:1},rally:{n:6},anvil:{n:8}}}}};
  const mk=link=>[{token:'t',orders:{atk:{link,hurt:true},def:{}}}];
  // only one synergy acts (the most practised by default), and it stays weak
  let s=mk(0);D.boost(s,W,()=>0);assert(s[0].orders.def.extra&&!s[0].orders.atk.vet&&!s[0].orders.atk.haste);
  s=mk(0);D.boost(s,W,()=>.06);assert(!s[0].orders.def.extra);
  assert(D.choose(W.t,'breakthrough'));s=mk(0);D.boost(s,W,()=>0);assert.strictEqual(s[0].orders.atk.haste,.01);assert(!s[0].orders.def.extra);
  assert(!D.choose(W.t,'nope'));assert(!D.choose({},'anvil'));assert.strictEqual(W.t.dots.active,'breakthrough');
  s=mk(undefined);D.boost(s,W,()=>0);assert(!s[0].orders.def.extra);
  console.log('boost pass');
}
{
  const o=(i,x={})=>({i,...x}),run=(mine,theirs,guard,tap)=>{
    const w={},grant=tap&&{k:tap},p={team:0,grant,orders:mine},m={team:0,name:'Bo',grant,orders:theirs},e={team:1,orders:{def:o(guard)}};
    D.record(w,p,[p,m,e]);return{got:Object.keys(w.dots.synergies),w};
  };
  let r=run({atk:o(0,{link:0})},{atk:o(0,{link:0})},2,'atk');assert(r.got.includes('timing'));
  assert.strictEqual(D.active(r.w.dots),undefined);
  assert(!run({atk:o(0,{link:0})},{atk:o(0,{link:0})},2,null).got.includes('timing'));
  r=run({atk:o(0,{stop:.5}),def:o(1,{did:true})},{atk:o(2)},0);assert(r.got.includes('flexible')&&r.got.includes('warning'));
  assert(!run({def:o(1,{did:true})},{atk:o(2)},2).got.includes('warning'));
  assert(r.w.dots.atk.drift.independence>0&&r.w.dots.atk.drift.leadership>0);
  console.log('new synergies pass');
}
{
  const got=(a,b,guard)=>{const w={},p={team:0,orders:{atk:a}},m={team:0,name:'Bo',orders:{atk:b}};D.record(w,p,[p,m,{team:1,orders:{def:{i:guard}}}]);return Object.keys(w.dots.synergies)};
  assert(got({i:0,link:0},{i:1},2).includes('loose'));
  assert(!got({i:0,link:0,knot:true},{i:1},2).includes('loose'));
  assert(got({i:0},{i:1,stop:.5},1).includes('flank'));
  assert(!got({i:0},{i:1,stop:.5},0).includes('flank'));
  console.log('loose and flank pass');
}
{
  const run=(atk,mate,guard)=>{const w={},p={team:0,orders:{atk}},s=[p];if(mate)s.push({team:0,name:'Bo',orders:{atk:mate}});if(guard!==undefined)s.push({team:1,orders:{def:{i:guard}}});D.record(w,p,s);const v=w.dots.atk.drift;return[v.leadership,v.aggression,v.independence,v.support]};
  const L={i:0,link:0};
  assert.deepStrictEqual(run({i:0}),[0,0,.5,0]);
  assert.deepStrictEqual(run({...L,stop:.5},{...L,stop:.5}),[0,0,-.5,.5]);
  assert.deepStrictEqual(run(L,L,0),[0,.25,-.5,.5]); // Breakthrough adds Aggression only
  assert.deepStrictEqual(run({...L,hurt:true},L,2),[0,0,-.5,.5]); // Rallying Bond does not stack Support
  const G=require('../lib/state'),finish=require('../lib/finish'),{fix}=require('../lib/wallet');
  const w=G.wallets.dup={coins:0,xp:0};fix(w);G.save=()=>{};
  const room={seats:[{token:'dup',team:0,orders:{atk:{i:0}}}],loot:[]};
  finish(room,[1,0]);const before=JSON.stringify(w);finish(room,[1,0]);
  assert.strictEqual(JSON.stringify(w),before);assert.strictEqual(w.dots.atk.xp,25);
  console.log('drift cleanup pass');
}
{
  const go=(xp,drift,atk)=>{const w={t:{}};const d=D.fixDots(w.t).atk;d.xp=xp;Object.assign(d.drift,drift);const s=[{token:'t',orders:{atk,def:{i:0}}}];D.temper(s,w);return atk.haste};
  assert.strictEqual(go(299,{independence:5},{i:0}),undefined);
  assert.strictEqual(go(300,{independence:5},{i:0}),.01);
  assert.strictEqual(go(9999,{independence:5},{i:0}),.03);
  assert.strictEqual(go(900,{independence:5},{i:0,link:0}),undefined);
  console.log('temper pass');
}
