/* Pure rules: nearest spot, which spot an order counts at, who takes what, payout. */
const a=require('assert'),{nearest,spotOf,capture,outcome}=require('../lib/rules');
a.equal(nearest([170,350]),0);a.equal(nearest([360,500]),1);a.equal(nearest([560,340]),2);
a.equal(spotOf('atk',[[0,0],[550,350]]),2);          // attack counts at its tip
a.equal(spotOf('def',[[170,350],[170,350],[550,350]]),0); // defense at its middle point
const s=(team,k,i,side=1)=>({team,orders:{[k]:{i,side}}});
let c=capture([s(0,'atk',1),s(0,'atk',1),s(1,'def',1)]);
a.deepEqual(c.took[0],[false,true,false]);a.deepEqual(c.score,[1,0]); // one guard stops only one attacker
c=capture([s(0,'atk',1),s(1,'def',1)]);a.deepEqual(c.score,[0,0]);     // met on the same side: held
c=capture([s(0,'atk',1,0),s(1,'def',1,2)]);a.deepEqual(c.score,[1,0]); // guard on the wrong side
const path=[{team:0,orders:{atk:{i:1,pts:[[200,520],[360,500]]}}},{team:1,orders:{def:{i:1,pts:[[310,460],[310,500],[310,540]]}}}];
a.deepEqual(capture(path).score,[0,0]);                                 // drawn paths meet on the left
a.deepEqual(outcome(2,1),['Victory',50,40]);a.deepEqual(outcome(1,1),['Stalemate',25,20]);a.deepEqual(outcome(0,1),['Defeat',10,10]);
console.log('rules ok');
const g=(cmd)=>[s(0,'atk',1),s(1,'def',1),{team:0,orders:{def:{i:1,side:1,cmd}}}];
a.deepEqual(capture(g('splash')).score,[1,0]);
a.deepEqual(capture(g('rally')).score,[1,0]);
a.deepEqual(capture([s(0,'atk',1),s(0,'atk',1),s(1,'def',1)],Math.random,1).score,[0,0]); // a hill guard stops two
a.deepEqual(capture([{team:0,orders:{atk:{i:1,style:'loop',pts:[[200,520],[360,500]]}}},path[1]]).score,[1,0]); // a loop slips the guard
const b=(k,team,boost)=>({team,orders:{[k]:{i:1,side:1,boost}}});
a.deepEqual(capture([b('atk',0,true),b('def',1)]).score,[1,0]);       // sprint beats one guard
a.deepEqual(capture([b('atk',0,true),b('def',1,true)]).score,[0,0]);  // unless that guard braces
