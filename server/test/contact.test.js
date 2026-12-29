const a=require('assert'),{reach,contact}=require('../lib/strategy/contact');
const dot=n=>({origin:{aggression:n},drift:{aggression:0}});
a.equal(reach(),60);a.equal(reach(dot(100)),80);a.equal(reach(dot(0)),40);
a.ok(reach(dot(65))>reach(dot(40)),'aggressive engages farther out');
const path=[[360,290]],at=[360,390]; // straight up from HQ (y 690)
a.equal(contact(path,at,60),240);a.equal(contact(path,at,80),220);
a.equal(contact(path,[500,390],60),null,'a path that stays away never fights');
a.equal(contact([[360,290]],[360,500],60),contact([[360,600],[360,400],[360,290]],[360,500],60),'sample count does not matter');
console.log('contact ok');
