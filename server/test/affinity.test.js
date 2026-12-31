const assert=require('assert'),A=require('../lib/strategy/affinity'),link=require('../lib/link');
const w={a:{dots:{affinity:'hill'}},b:{dots:{}}},seat=t=>({team:0,token:t,orders:{atk:{i:1,pts:[[360,500]]}}});
const s=[seat('a'),seat('b')];A.prepare(s,w,[{k:'hill',i:1}]);link.pairs(s);A.apply(s);
assert.strictEqual(s[0].orders.atk.haste,undefined); // Mountain gives no speedassert.strictEqual(s[1].orders.atk.haste,undefined);
assert(A.onRoad([[385,595],[360,500]]));assert(!A.onRoad([[60,600],[60,400],[170,350]]));
assert(A.pick(w.b,'road'));assert(!A.pick(w.b,'cabin'));
console.log('affinity ok');
