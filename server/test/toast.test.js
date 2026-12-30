/* System: quality. Toasts queue one at a time; wallet numbers and level are coerced. */
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const live=[],timers=[],win={BN:{PAL:[],wal:{coins:5,xp:0},draw(){},save(){}}};
const node=()=>({style:{},setAttribute(){},remove(){live.splice(live.indexOf(this),1)}});
const ctx=vm.createContext({window:win,setTimeout:(f,ms)=>timers.push(f),document:{createElement:node,body:{append:d=>live.push(d)}}});
for(const f of ['ui','wallet'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../../docs/banner',f+'.js'),'utf8'),ctx);
const B=win.BN;
B.toast(null,'one');B.toast(null,'two');B.toast(null,'two');
a.equal(live.length,1);timers.shift()();a.equal(live[0].textContent,'two');timers.shift()();a.equal(live.length,0);a.equal(timers.length,0);
B.setWallet({coins:'40',xp:'250'});a.deepEqual([B.wal.coins,B.wal.xp],[40,250]);
B.setWallet({coins:'',xp:NaN});B.setWallet({coins:-1,xp:'abc'});a.deepEqual([B.wal.coins,B.wal.xp],[40,250]);
a.deepEqual([B.level(0),B.level(99),B.level('250'),B.level(undefined)],[1,1,3,1]);
console.log('toast ok');
