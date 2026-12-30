/* System: Strategy. Dot reports: who says it, veteran wording, and what is never sent. */
const assert=require('assert'),near=require('../lib/near');
const me={team:0,token:'t',orders:{atk:{i:0},def:{i:1}}},foe=i=>({team:1,orders:{atk:{i}}});
assert.deepStrictEqual(near(me,[me,foe(1)],{}),{near:'def',say:'Something is near'});
assert.strictEqual(near(me,[me,foe(0)],{}).near,'atk');
assert.strictEqual(near(me,[me,foe(2)],{}),null);
assert.strictEqual(near(me,[me,{team:0,orders:{atk:{i:1}}}],{}),null);
assert.match(near(me,[me,foe(1)],{t:{xp:200,dots:{def:{xp:300}}}}).say,/I could Rally/);
assert.strictEqual(near(me,[me,foe(1)],{t:{xp:0,dots:{def:{xp:300}}}}).say,'Something is near'); // Rally locked
console.log('near ok');
