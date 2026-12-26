/* Fairness: earned rank and purchased cosmetics never change capture strength, and coins never buy rank. */
const a=require('assert'),G=require('../lib/state'),war=require('../lib/war'),{capture}=require('../lib/rules');
G.save=()=>{};
const wallet=r=>({coins:999,xp:0,stats:{games:9},squad:{atk:{r,hurt:false},def:{r,hurt:false}}});
const fight=(atk,def,extra={})=>{
  G.wallets={a:wallet(atk),d:wallet(def)};
  const seats=[{team:0,token:'a',orders:{atk:{i:1,side:1,...extra}}},{team:1,token:'d',orders:{def:{i:1,side:1,...extra}}}];
  war.mark(seats);return capture(seats).score;
};
// one attacker against one guard is held at every rank pairing, with or without cosmetics
for(const x of [0,1,2,3])for(const y of [0,1,2,3])for(const c of [{},{skin:3,banner:{skin:3},unit:'gold'}])a.deepEqual(fight(x,y,c),[0,0]);
// two attackers always beat one guard, even a top-rank one
G.wallets={d:wallet(3)};
const two=[0,0].map(()=>({team:0,bot:true,orders:{atk:{i:1,side:1}}})).concat({team:1,token:'d',orders:{def:{i:1,side:1}}});
war.mark(two);a.deepEqual(capture(two).score,[1,0]);
// coins buy neither rank nor healing; a wound clears after a match without a beating, and rank is kept
a.equal(war.upgrade,undefined);
G.wallets={a:wallet(2)};const w=G.wallets.a;w.squad.atk.hurt=true;
war.settle([{team:0,token:'a',orders:{atk:{i:1,style:'sneak'}}}],[[false,false,false],[false,false,false]]);
a.deepEqual(w.squad.atk,{r:2,hurt:false});a.equal(w.coins,999);
console.log('fair ok');
