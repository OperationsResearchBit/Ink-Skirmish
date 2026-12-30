/* Orders are locked: work out who took what, reveal orders, radio lines per spot, then finish. */
const {SPOTS,STEP}=require('./config'),{all,mates,send}=require('./net'),{capture,sideOf}=require('./rules'),finish=require('./finish'),war=require('./war'),cabins=require('./cabins'),link=require('./link');
module.exports=function resolve(r){
  if(r.phase!=='plan')return;
  r.phase='march';clearInterval(r.timer);
  const affinity=require('./strategy/affinity'),wallets=require('./state').wallets;
  affinity.prepare(r.seats,wallets,r.terrain);
  link.pairs(r.seats);
  const near=require('./near'),march=[0,1].map(t=>({t:'march',step:STEP,heard:war.heard(r,t),orders:r.seats.filter(s=>s.team===t).flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,i:o.i,side:o.pts?sideOf(k,o.i,o.pts):o.side,pts:o.pts,link:o.link,knot:o.knot})))}));
  const request=require('./strategy/request');
  r.seats.forEach(s=>{const n=!s.bot&&near(s,r.seats,wallets,r.terrain);s.grant=n?request(s,r.seats,wallets,n):null; // always reset: seats are reused
    const got=s.grant&&{guard:'Keep guard',rally:'Rally',splash:'Ink Splash'}[s.grant.cmd];
    if(got)n.say=`Something is near. Requesting ${got}.`; // name what is really asked for
    send(s,{...march[s.team],...n});if(n)send(s,{t:'radio',line:`HQ: “${n.say}”`});
    if(got)send(s,{t:'radio',line:`HQ: “Request granted: ${got}.”`})}); // owner only
  r.loot=cabins.collect(r.seats,r.styles);
  setTimeout(()=>fight(r),STEP);
};
const spotLine=(took,t,i)=>`${SPOTS[i][0]}: ${took[t][i]?'“We took their position.”':'“No breakthrough.”'} ${took[1-t][i]?'“They overran our line!”':'“Our line is quiet.”'}`;
function fight(r){
  r.phase='radio';
  war.mark(r.seats);
  link.share(r.seats);
  require('./dots').boost(r.seats,require('./state').wallets);
  require('./dots').temper(r.seats,require('./state').wallets);
  require('./strategy/affinity').apply(r.seats);
  const {took,score}=capture(r.seats,Math.random,r.terrain?.find(t=>t.k==='hill')?.i);
  // Orders are locked now, so revealing them cannot be used to cheat.
  [0,1].forEach(t=>mates(r,t,{t:'battle',step:STEP,took,radio:SPOTS.map((o,i)=>({at:STEP*(i+1),line:spotLine(took,t,i)})),orders:r.seats.flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,i:o.i,side:o.side,stop:o.stop,vet:o.vet,hurt:o.hurt,cmd:o.cmd,at:o.at,link:o.link,knot:s.team===t?o.knot:undefined,zapped:o.zapped,boost:o.boost,aff:o.aff,strong:o.strong,clean:o.clean,style:o.style,pts:s.team===t||o.cmd==='guard'?o.pts:undefined})))}));
  war.settle(r.seats,took);
  r.seats.forEach(s=>Object.entries(s.orders).forEach(([k,o])=>o.clean&&send(s,{t:'radio',line:`HQ: “Clean ${k==='atk'?'arrow':'guard'}. It counts double.”`})));
  all(r,{t:'radio',line:'HQ: “Orders received. All squads moving.”'});
  SPOTS.forEach((o,i)=>setTimeout(()=>[0,1].forEach(t=>mates(r,t,{t:'radio',beat:true,line:spotLine(took,t,i)})),STEP*(i+1)));
  setTimeout(()=>finish(r,score),STEP*4);
}
