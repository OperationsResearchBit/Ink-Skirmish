// Battle Report contrast (EAS-004): every order line is drawn in dark marker, not the label outline colour.
const assert=require('node:assert'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'../../docs/game/card-orders.js'),'utf8');
const seen=[],g={strokeStyle:'#fbf8f1',globalAlpha:1,dash:[],setLineDash(d){this.dash=d}};
const draw=kind=>seen.push({kind,stroke:g.strokeStyle,alpha:g.globalAlpha,dash:g.dash.length});
const ctx={side:'a',SPOTS:[{x:100,y:100}],isMyOrder:o=>o.team==='a',ringPts:()=>[],
  cardPath:(c,o)=>draw(o.k),cardLine:()=>draw('head'),
  battle:{orders:[{team:'a',i:0,k:'atk'},{team:'a',i:0,k:'def'},{team:'b',i:0,k:'atk'},{team:'b',i:0,k:'def'}]}};
vm.runInNewContext(src,ctx);ctx.cardOrders(g,p=>p);
assert.strictEqual(seen.length,8);
assert.ok(seen.every(s=>s.stroke==='#3a3a3a'));
assert.strictEqual(seen.filter(s=>s.alpha===1).length,4);
assert.strictEqual(seen.filter(s=>s.alpha===.45).length,4);
assert.ok(seen.every(s=>(s.kind==='def')===(s.dash>0)));
assert.strictEqual(g.globalAlpha,1);
console.log('card orders ok');
