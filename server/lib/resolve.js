/* Orders are locked: work out who took what, reveal orders, radio lines per spot, then finish. */
const {SPOTS,STEP}=require('./config'),{all,mates}=require('./net'),{capture}=require('./rules'),finish=require('./finish'),war=require('./war');
module.exports=function resolve(r){
  if(r.phase!=='plan')return;
  r.phase='radio';clearInterval(r.timer);
  war.mark(r.seats);
  const {took,score}=capture(r.seats,Math.random,r.terrain?.find(t=>t.k==='hill')?.i);
  // Orders are locked now, so revealing them cannot be used to cheat.
  [0,1].forEach(t=>mates(r,t,{t:'battle',step:STEP,took,orders:r.seats.flatMap(s=>Object.entries(s.orders).map(([k,o])=>({team:s.team,k,i:o.i,side:o.side,stop:o.stop,vet:o.vet,hurt:o.hurt,cmd:o.cmd,style:o.style,pts:s.team===t?o.pts:undefined})))}));
  war.settle(r.seats,took);
  all(r,{t:'radio',line:'HQ: “Orders received. All squads moving.”'});
  SPOTS.forEach((o,i)=>setTimeout(()=>[0,1].forEach(t=>mates(r,t,{t:'radio',
    line:`${o[0]}: ${took[t][i]?'“We took their position.”':'“No breakthrough.”'} ${took[1-t][i]?'“They overran our line!”':'“Our line is quiet.”'}`})),STEP*(i+1)));
  setTimeout(()=>finish(r,score),STEP*4);
};
