/* System: Strategy. Dot requests: permission, veteran status, level locks, one grant, and the two rewards. */
const a=require('assert'),request=require('../lib/strategy/request'),{ask}=require('../lib/strategy/traits'),mark=require('../lib/strategy/labels');
const seat=(atk,def)=>({team:0,token:'t',orders:{atk:{i:atk},def:{i:def}}});
const w=(xp,dot=300,on=true)=>({t:{xp,dots:{atk:{xp:dot,ask:on},def:{xp:dot,ask:on}}}});
const got=(s,xp,near,...o)=>request(s,[s],w(xp,...o),near&&{near})?.cmd??null;
a.equal(got(seat(0,1),400,'def'),'guard');
a.equal(got(seat(1,1),200,'def'),'rally','attacker shares the guarded spot, level 3');
a.equal(got(seat(1,1),199,'def'),'guard','Rally is locked below level 3');
a.equal(got(seat(0,1),400,'atk'),'splash');
a.equal(got(seat(0,1),399,'atk'),null,'Ink Splash is locked below level 5');
a.equal(got(seat(0,1),900,null),null,'no report, no request');
a.equal(got(seat(0,1),900,'def',299),null,'not a veteran');
a.equal(got(seat(0,1),900,'def',300,false),null,'permission off');
a.equal(got({team:0,token:'t',orders:{atk:{i:0}}},900,'atk'),null,'no line to carry the ability');
for(const k of ['atk','def'])a.equal(request({...seat(1,1),cmd:'splash'},[],w(400),{near:k}),null,'picked Ink Splash is kept');
a.equal(request({...seat(1,1),cmd:'splash'},[],w(200),{near:'def'}).cmd,'rally','a locked Splash pick does not block a request');
const me={dots:{atk:{xp:300},def:{xp:10}}};
a.equal(ask(me,'atk',true),true);a.equal(me.dots.atk.ask,true);
a.equal(ask(me,'def',true),false,'recruits cannot');a.equal(ask(me,'__proto__',true),false);
a.equal(ask(me,'atk','yes'),true);a.equal(me.dots.atk.ask,false,'only true turns it on');
for(const [grant,n] of [[null,0],[{k:'def'},1]]){const d={};mark(d,'def',{i:0},{grant},[],false);a.equal(d.marks.Disciplined||0,n)}
console.log('request ok');
