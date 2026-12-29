/* Campaign: production data and resolver. Data shape, balance counts, separate saves. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const dir=path.join(__dirname,'../../docs/game');
const store={},box={Sound:{},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}}};
vm.createContext(box);
const src=['camp-a','camp-b','camp-res','camp-c','camp-d','camp-sets','camp-play'].map(f=>fs.readFileSync(path.join(dir,f+'.js'),'utf8')).join('\n');
vm.runInContext(src+';this.api={CHRON,CLASSIC,campUse,campResolve,campSave,campHint,list:()=>CAMP}',box);
const {CHRON,CLASSIC,campUse,campResolve,campSave,campHint,list}=box.api;
assert.strictEqual(CHRON.length,8);assert.strictEqual(CLASSIC.length,4);assert.strictEqual(list(),CHRON);
for(const s of [...CHRON,...CLASSIC]){
  assert(s.ea.length===s.sp.length&&s.ed.length===s.sp.length,s.n);
  for(const [n,x,y] of s.sp)assert(x>=44&&x<=556&&y>=40&&y<=340,s.n+' '+n);
  assert(!/(attack|defend) \./.test(campHint(s)),campHint(s));
}
const split=(n,k)=>k===1?[[n]]:Array.from({length:n+1},(_,i)=>split(n-i,k-1).map(r=>[i,...r])).flat();
const want=[[3,6,0,0,3,0],[4,12,0,0,4,0],[19,21,0,9,7,3],[28,51,21,18,7,3],[37,63,0,27,7,3],[420,231,49,301,91,28],[325,291,84,266,36,23],[916,1010,524,714,148,54]];
campUse(true);
CHRON.forEach((s,i)=>{
  const t=[0,0,0,0,0,0];
  for(const a of split(s.a,s.sp.length))for(const d of split(s.d,s.sp.length)){
    delete store.inkCamp8;const info={},r=campResolve(i,s,{a,d},info),st=campSave()[i]||0;
    t[r.win?0:info.textContent.startsWith('Stalemate')?1:2]++;if(st)t[2+st]++;
  }
  assert.deepStrictEqual(t,want[i],s.n+' '+t);
});
// Saves stay apart, and a worse replay keeps the best stars.
for(const k in store)delete store[k];
store.inkCamp='[3,2,1,2]';
assert.strictEqual(campSave().length,0);
campResolve(0,CHRON[0],{a:[0,1,0],d:[1,0,0]},{});campResolve(0,CHRON[0],{a:[0,0,0],d:[0,0,0]},{});
assert.strictEqual(store.inkCamp8,'[2]');assert.strictEqual(store.inkCamp,'[3,2,1,2]');
campUse(false);assert.strictEqual(list(),CLASSIC);assert.strictEqual(campSave().join(),'3,2,1,2');
console.log('campaign ok');
