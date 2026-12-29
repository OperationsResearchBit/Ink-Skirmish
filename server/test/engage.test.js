/* Sandbox engagement rule (not live). */
const a=require('assert'),E=require('../../docs/sandbox/engage/rule');
const dot=(trait,x=0,y=0)=>({trait,x,y}),R=(d,all=[d])=>E.radius(d,all);
const up=px=>[[px,200],[px,-200]];
a.equal(R(dot('')),30);a.equal(R(dot('aggression')),50);a.equal(R(dot('leadership')),30);
const s=dot('support'),i=dot('independence'),mate=dot('',60,0);
a.deepEqual([R(s),R(s,[s,mate]),R(i),R(i,[i,mate])],[30,50,50,30]);
a.equal(E.touch(up(0),dot(''),30),170);                 // direct
a.equal(E.touch(up(31),dot(''),30),null);               // near miss
a.equal(E.touch([[-200,0],[200,0]],dot(''),30),170);    // side
a.equal(E.touch([[0,-200],[0,200]],dot(''),30),170);    // rear
a.equal(E.touch(up(-25),dot(''),30),E.touch(up(25),dot(''),30)); // mirrored
const two=[dot('',0,0),dot('',0,100)];
a.equal(E.first(up(0),two).d,two[1],'the defender met first fights');
a.equal(E.first(up(200),two),null);
console.log('engage ok');
