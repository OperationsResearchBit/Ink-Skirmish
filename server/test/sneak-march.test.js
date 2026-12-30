/* EAS-033 end to end: through the real resolve step, a Sneak attack sends no report, sound or request. */
const a=require('assert');process.env.STEP='600000';
const resolve=require('../lib/resolve'),G=require('../lib/state');
const run=style=>{
  const got=[],ws={readyState:1,send:d=>got.push(JSON.parse(d))};
  G.wallets.t={xp:900,dots:{def:{xp:300,ask:true},atk:{xp:0}}};G.wallets.u={xp:0,dots:{}};
  const me={team:0,token:'t',ws,bot:false,orders:{def:{i:1}}};
  const foe={team:1,token:'u',ws:{readyState:1,send(){}},bot:false,orders:{atk:{i:1,style}}};
  resolve({phase:'plan',seats:[me,foe],terrain:[]});
  return {march:got.find(m=>m.t==='march'),radio:got.filter(m=>m.t==='radio').map(m=>m.line).join(' ')};
};
const loud=run(undefined),quiet=run('sneak');
a.equal(loud.march.near,'def');a.match(loud.radio,/Something is near/);a.match(loud.radio,/Request granted/);
a.equal(loud.march.heard.length,1);
a.equal(quiet.march.near,undefined);a.equal(quiet.march.heard.length,0);a.equal(quiet.radio,'');
console.log('sneak march ok');process.exit(0);
