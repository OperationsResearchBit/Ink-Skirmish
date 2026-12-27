/* System: Strategy. Records a finished match and re-exports the strategy API. Server-owned. */
const {VETERAN,DOCTRINES,CAP}=require('./strategy/data');
const {fixDots,applyDrift,equip}=require('./strategy/traits');
const mark=require('./strategy/labels');
const {synergies,active,choose}=require('./strategy/synergies');
const {boost,temper}=require('./strategy/effects');
/* One finished match. Drift and bonds come from squad linking. */
function record(w,p,seats,loot=[]){
  // One lesson per trait per match: the link or solo lesson comes first, synergies only fill other traits.
  const dots=fixDots(w),lesson={};
  for(const [k,o] of Object.entries(p.orders)){
    const d=dots[k];if(!d)continue;
    d.xp+=25;
    if(o.ground){d.terrain??={};d.terrain[o.ground]=(d.terrain[o.ground]||0)+1}
    mark(d,k,o,p,seats,loot.some(l=>l.p===p));
    if(k!=='atk')continue; // only attackers can link
    const mate=o.link!==undefined&&seats.find(s=>s!==p&&s.team===p.team&&s.orders.atk?.link===o.link);
    if(mate){
      lesson.support=.5;lesson.independence=-.5;
      const n=mate.name||mate.nick||'Ally',b=Object.hasOwn(d.bonds,n)?d.bonds[n]:(d.bonds[n]={progress:0,interactions:0});
      b.interactions++;b.progress=Math.min(100,b.progress+4);
      d.recent.unshift(`Linked with ${n}.`);
      d.bonds=Object.fromEntries(Object.entries(d.bonds).sort((a,c)=>c[1].progress-a[1].progress).slice(0,5));
    }else{lesson.independence=.5;d.recent.unshift('Attacked without a link.')}
    d.recent.length=Math.min(d.recent.length,3);
  }
  const found=synergies(dots,p,seats,lesson);
  for(const [t,v] of Object.entries(lesson))applyDrift(dots.atk,t,v);
  return found;
}
module.exports={temper,boost,active,choose,fixDots,applyDrift,equip,record,DOCTRINES,VETERAN,CAP};
