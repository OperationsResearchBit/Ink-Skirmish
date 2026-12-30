/* System: quality. Dot ids are permanent: append new ones, never rename or reuse. */
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const store={inkDeploy:'[3,0,3,99]'};
const ctx=vm.createContext({UNITS:[],TIERS:[],INK:{},document:{querySelector:()=>({addEventListener(){}})},
  localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}}});
for(const f of ['cd','cm','catalog','vault-save'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../../docs/units',f+'.js'),'utf8'),ctx);
const ids=vm.runInContext('UNITS.map(u=>u.id)',ctx);
const fixed='ink solar turbo thorn extreme align flower fire ice terror summon mimic gear void poison greed wind combo sniper hex saw alchemy execution switch predator decay laser metal judgment mutation seal bubble'.split(' ');
a.deepEqual([...ids].slice(0,fixed.length),fixed);
const S=ctx.INK.vaultSave;
a.deepEqual([...S.load()],[3,0]); // old index saves still load
S.save([2,5]);a.equal(store.inkSixIds,'["turbo","align"]');a.equal(store.inkDeploy,'[2,5]');
store.inkSixIds='["align","gone","turbo"]';a.deepEqual([...S.load()],[5,2]); // ids win over order
store.inkSixIds='{';a.deepEqual([...S.load()],[]);
console.log('dot-id ok');
