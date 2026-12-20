/* Pure rules: nearest spot, which spot an order counts at, who takes what, payout. */
const a=require('assert'),{nearest,spotOf,capture,outcome}=require('../lib/rules');
a.equal(nearest([170,350]),0);a.equal(nearest([360,500]),1);a.equal(nearest([560,340]),2);
a.equal(spotOf('atk',[[0,0],[550,350]]),2);          // attack counts at its tip
a.equal(spotOf('def',[[170,350],[170,350],[550,350]]),0); // defense at its middle point
const s=(team,k,i)=>({team,orders:{[k]:{i}}});
let c=capture([s(0,'atk',1),s(0,'atk',1),s(1,'def',1)]);
a.deepEqual(c.took[0],[false,true,false]);a.deepEqual(c.score,[1,0]); // 2 attackers beat 1 defender
c=capture([s(0,'atk',1),s(1,'def',1)]);a.deepEqual(c.score,[0,0]);     // a tie holds
a.deepEqual(outcome(2,1),['Victory',50,40]);a.deepEqual(outcome(1,1),['Stalemate',25,20]);a.deepEqual(outcome(0,1),['Defeat',10,10]);
console.log('rules ok');
