/* Release gate: wallets from the first release still load, and a dot's look never changes a result. */
const a=require('assert'),G=require('../lib/state'),{fix,pub}=require('../lib/wallet'),war=require('../lib/war'),{boost}=require('../lib/dots'),affinity=require('../lib/strategy/affinity'),{capture}=require('../lib/rules'),{build}=require('../lib/muster');
G.save=()=>{};
// first release stored only coins and xp
for(const old of [{coins:0,xp:0},{coins:730,xp:1200}]){
  const w=fix(JSON.parse(JSON.stringify(old)));
  a.deepEqual([w.coins,w.xp],[old.coins,old.xp]);
  a.ok(w.nick&&w.dots.atk&&w.dots.def&&w.stats.games===0);
  a.deepEqual(fix(JSON.parse(JSON.stringify(w))),w); // loading twice changes nothing
  a.doesNotThrow(()=>JSON.stringify(pub(w)));
}
// same two matches, plain look against every cosmetic changed
const look={banner:{color:5,pattern:4,emblem:4,skin:3},owned:{color:[0,5],pattern:[0,1,4],emblem:[0,4],skin:[0,3],cast:[0,1]},nick:'Gilded'};
const fight=(atk,skins)=>{
  G.wallets={};
  const seats=[...Array(atk).fill(0),1].map((team,n)=>{const token='p'+n,k=team?'def':'atk';
    G.wallets[token]=fix({coins:0,xp:0,...(skins?JSON.parse(JSON.stringify(look)):{})});
    return {team,token,orders:{[k]:{i:1,side:1}}}});
  affinity.prepare(seats,G.wallets);war.mark(seats);boost(seats,G.wallets);affinity.apply(seats);
  return capture(seats).score;
};
for(const n of [1,2,3])a.deepEqual(fight(n,true),fight(n,false));
// the roster sent to players never carries the recovery code
const p=build([{team:0,token:'x'}],{x:{coins:1,xp:1,code:'SECRET-CODE',seen:1}})[0].players[0];
a.deepEqual(Object.keys(p).sort(),['banner','bot','distinctions','name','playstyle','tier']);
console.log('compat ok');
