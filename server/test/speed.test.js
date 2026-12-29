/* System: Strategy. Records what an arrival-speed bonus does today: it never changes who takes a spot without
   commander abilities, but the faster dot reaches the guard first and can be the one stopped. */
const a=require('assert'),{capture}=require('../lib/rules');
const fight=haste=>{
  const seats=[{team:0,orders:{atk:{i:1,side:1,haste}}},{team:0,orders:{atk:{i:1,side:1,haste:.01}}},{team:1,orders:{def:{i:1,side:1}}}];
  return {score:capture(seats).score,stopped:seats.slice(0,2).map(s=>s.orders.atk.stop!==undefined)};
};
a.deepEqual(fight(0),{score:[1,0],stopped:[false,true]});
a.deepEqual(fight(.02),{score:[1,0],stopped:[true,false]});
console.log('speed ok');
