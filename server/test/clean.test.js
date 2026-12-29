// Clean stroke: what counts, the effect on capture, and that client and server judge alike.
const assert=require('node:assert'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const clean=require('../lib/clean'),{capture}=require('../lib/rules');
const line=(f,n=40)=>Array.from({length:n+1},(_,i)=>f(i/n));
const straight=line(u=>[360,690-190*u]),curve=line(u=>[360-190*u-60*Math.sin(Math.PI*u),690-340*u]);
const shaky=line(u=>[360+(Math.round(u*40)%2?9:-9)*(u<1),690-190*u]);
const loop=[...line(u=>[360,690-150*u],20),...line(u=>[360+35*Math.sin(2*Math.PI*u),505+35*Math.cos(2*Math.PI*u)],30),[360,500]];
const cases=[['atk',straight,360,500,true],['atk',curve,170,350,true],['atk',shaky,360,500,false],['atk',loop,360,500,false],
  ['atk',straight,360,440,false],['def',line(u=>[280+80*u,500]),360,500,true],['atk',undefined,360,500,false]];
const client=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../docs/game/clean.js'),'utf8')+';isClean');
for(const [k,pts,x,y,want] of cases){assert.strictEqual(clean(k,pts,x,y),want);assert.strictEqual(client(k,pts,x,y),want)}
const wall=line(u=>[320+80*u,500]),rough=wall.map((p,i)=>[p[0],500+(i%2?14:-14)*(i!==20)]);
const took=(a,d)=>capture([{team:0,orders:{atk:{i:1,pts:a}}},{team:1,orders:{def:{i:1,pts:d}}}]).took[0][1];
assert.strictEqual(took(straight,wall),false); // clean against clean: blocked, as before
assert.strictEqual(took(shaky,rough),false);
assert.strictEqual(took(straight,rough),true); // skill beats a sloppy guard
assert.strictEqual(took(shaky,wall),false);
console.log('clean ok');
