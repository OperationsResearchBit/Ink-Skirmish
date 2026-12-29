const a=require('assert'),{build}=require('../lib/muster');
const wallets={h1:{coins:900,xp:420,nick:'Painter One',banner:{color:2,pattern:3,emblem:4,skin:1},dots:{atk:{labels:['Aggressive','Scout'],origin:{leadership:48,aggression:65,independence:35,support:42},drift:{},doctrine:'coordinated'},def:{labels:['Steadfast']}}},h2:{coins:0,xp:0,nick:'Painter Two',banner:{color:99,pattern:-1,emblem:80},dots:{}}};
const seats=[{team:0,token:'h1',name:'seat-one'},{team:0,bot:true,name:'Moss'},{team:1,token:'h2',name:'seat-two'},...Array.from({length:7},(_,i)=>({team:i<3?0:1,bot:true,name:'Bot '+i}))];
const roster=build(seats,wallets);
a.equal(roster.length,2);a.equal(roster[0].players.length,5);a.equal(roster[1].players.length,5);\nfor(const side of roster){a.equal(side.players.filter(p=>!p.bot).length,1);a.equal(side.players.filter(p=>p.bot).length,4)}
a.equal(roster[0].players[0].name,'Painter One');a.equal(roster[0].players[0].tier,'Recruit');
a.deepEqual(roster[0].players[0].distinctions,['Aggressive','Scout']);a.equal(roster[0].players[0].playstyle,'Coordinated');
a.equal(roster[0].players[1].bot,true);a.equal(roster[0].players[1].name,'Moss');
a.deepEqual(roster[1].players[0].banner,{color:0,pattern:0,emblem:0,skin:0});
for(const p of [...roster[0].players,...roster[1].players]){a.equal(Object.hasOwn(p,'coins'),false);a.equal(Object.hasOwn(p,'xp'),false);a.equal(Object.hasOwn(p,'token'),false);a.equal(Object.hasOwn(p,'hist'),false)}
console.log('muster ok');
