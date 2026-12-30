/* Match clock and start: tick each second, fill empty seats with bots, send each human the plan screen. */
const crypto=require('crypto'),Bots=require('../bots'),G=require('./state'),{PLAN,SPOTS,NAMES}=require('./config');
const {send,all}=require('./net'),{fix}=require('./wallet'),resolve=require('./resolve'),war=require('./war'),ladder=require('./ladder'),muster=require('./muster');
function tick(r){
  if(--r.secs>0)return all(r,{t:'tick',secs:r.secs});
  r.phase==='lobby'?start(r):resolve(r);
}
function start(r){
  if(G.open===r)G.open=null;
  if(G.ranked===r)G.ranked=null;
  r.phase='plan';r.secs=PLAN;
  r.seats.forEach((s,i)=>{
    if(!s)r.seats[i]={bot:true,team:i<5?0:1,name:NAMES[i],orders:{}};
  });
  r.rated=ladder.eligible(r);
  const dice=()=>crypto.randomInt(1000)/1000;
  const styles=[Bots.pick(dice),Bots.pick(dice)];
  Bots.plan(r.seats,0,dice,styles[0]);Bots.plan(r.seats,1,dice,styles[1]);r.styles=styles;
  r.terrain=war.terrain(r.seats);
  for(const p of r.seats.filter(s=>!s.bot)){
    const held=[0,0,0];
    r.seats.forEach(s=>s.bot&&s.team!==p.team&&s.orders.def&&held[s.orders.def.i]++);
    const spot=crypto.randomInt(10)<7?held.indexOf(Math.min(...held)):crypto.randomInt(3);
    const w=fix(G.wallets[p.token]??={coins:0,xp:0});w.seen=Date.now();G.save([p.token]); // in a match: sweep.js must not remove it
    send(p,{t:'plan',terrain:r.terrain,squad:war.squad(w),secs:r.secs,team:p.team,you:p.name,muster:muster.build(r.seats,G.wallets),
      hint:`${r.code?'':r.rated?'Ranked match. ':'Unranked. '}Scout: “Looks thin at the ${SPOTS[spot][0]}. Not certain. ${r.seats.some(s=>s.bot&&s.team!==p.team)?Bots.STYLES[styles[1-p.team]].tell:''}”`,
      bots:r.seats.filter(s=>s.bot&&s.team===p.team).map(s=>{const [k,o]=Object.entries(s.orders)[0];return{name:s.name,k,i:o.i}})});
  }
  for(const b of r.seats.filter(s=>s.bot))for(const [k,o] of Object.entries(b.orders)){o.side=crypto.randomInt(3);war.fog(r,b,k,o)}
}
module.exports={tick,start};
