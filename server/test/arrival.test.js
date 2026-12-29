/* Records current behavior: arrival order picks WHICH attacker is stopped, not whether the team breaks through. */
const a=require('assert'),{capture}=require('../lib/rules');
const run=(fast,cmd)=>{
  const atk=haste=>({team:0,orders:{atk:{i:1,side:1,haste}}});
  const seats=[atk(fast),atk(0),{team:1,orders:{def:{i:1,side:1,cmd}}}];
  const {took}=capture(seats);
  return {took:took[0][1],one:seats[0].orders.atk,two:seats[1].orders.atk};
};
let r=run(.2);
a.equal(r.one.stop,.76,'faster attacker meets the guard first');a.equal(r.two.stop,undefined);a.ok(r.took);
r=run(-.2);
a.equal(r.one.stop,undefined,'slower attacker gets through');a.equal(r.two.stop,.76);a.ok(r.took);
r=run(.2,'guard');
a.equal(r.one.zapped,true,'the glowing line catches the first arrival');a.equal(r.two.zapped,undefined);
console.log('arrival ok');
