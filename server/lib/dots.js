/* Dot veterancy, personality drift and bonds. Server-owned. Changes preferences only, never combat numbers. */
const TRAITS=['leadership','aggression','independence','support'],CAP=10,STEP=.5,VETERAN=300;
const DOCTRINES={mentors_call:'Mentor’s Call',last_stand:'Last Stand',coordinated:'Coordinated',independent:'Independent'};
const START={atk:[48,65,35,42],def:[55,40,30,60]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const make=k=>({xp:0,origin:Object.fromEntries(TRAITS.map((t,n)=>[t,START[k][n]])),drift:Object.fromEntries(TRAITS.map(t=>[t,0])),doctrine:null,bonds:{},recent:[]});
const fixDots=w=>{w.dots??={atk:make('atk'),def:make('def')};return w.dots};
function applyDrift(dot,trait,change){
  if(!TRAITS.includes(trait)||!Number.isFinite(change))return;
  const o=dot.origin[trait];
  dot.drift[trait]=clamp(dot.drift[trait]+clamp(change,-STEP,STEP),Math.max(-CAP,-o),Math.min(CAP,100-o));
}
function equip(w,k,id){
  const d=(k==='atk'||k==='def')&&fixDots(w)[k];
  if(!d||d.xp<VETERAN||!Object.hasOwn(DOCTRINES,id))return false;
  d.doctrine=id;return true;
}
/* Labels come from how a dot has actually played; three marks earn one. */
const EARN=3,SYNERGIES={anvil:['Anvil & Hammer',8],breakthrough:['Breakthrough',6],rally:['Rallying Bond',6],timing:['Perfect Timing',6],flexible:['Flexible Formation',6],warning:['Early Warning',6],loose:['Loose Command',6],flank:['Open Flank',6]};
// Each synergy nudges one trait. Only the FIGHT ones also affect battles.
const NUDGE={anvil:'support',breakthrough:'aggression',rally:'support',timing:'aggression',flexible:'independence',warning:'leadership',loose:'independence',flank:'independence'},FIGHT=['anvil','breakthrough','rally'];
const REVEAL=3; // a synergy is only a hint until it has happened this often
const won=(k,o)=>k==='atk'?o.stop===undefined:!!o.did;
function mark(d,k,o,p,seats,scout){
  const got=[];
  if(o.style==='charge')got.push('Aggressive','Bold');
  if(o.style==='sneak')got.push('Cautious','Patient');
  if(o.style==='loop'&&won(k,o))got.push('Opportunist');
  if(k==='def'&&o.did)got.push('Steadfast');
  if(k==='atk'&&o.link!==undefined&&!o.knot)got.push('Leadership');
  if(k==='atk'&&o.link===undefined&&won(k,o))got.push('Lonewolf');
  if(o.hurt&&won(k,o))got.push('Resilient');
  if(p.tap===k)got.push('Disciplined');
  if(k==='atk'){const s=o.style||'plain';if(d.style&&d.style!==s)got.push('Adaptive');d.style=s;if(scout)got.push('Scout')}
  d.marks??={};for(const l of got)d.marks[l]=(d.marks[l]||0)+1;
  d.labels=Object.keys(d.marks).filter(l=>d.marks[l]>=EARN);
}
/* Each synergy counts once per match. Returns what was newly discovered or mastered, for the card. */
function synergies(dots,p,seats,lesson){
  const mates=seats.filter(s=>s!==p&&s.team===p.team),mine=p.orders,hit={};
  const name=s=>s.name||s.nick||'Ally',adv=o=>o&&o.stop===undefined;
  for(const m of mates){
    const a=mine.atk,b=m.orders.atk,linked=a&&b&&a.link!==undefined&&a.link===b.link;
    if((mine.def?.did&&adv(b))||(m.orders.def?.did&&adv(a)))hit.anvil??=name(m);
    if(linked&&(adv(a)||adv(b))&&seats.some(e=>e.team!==p.team&&e.orders.def?.i===a.i))hit.breakthrough??=name(m);
    if(linked&&(a.hurt||b.hurt)&&adv(a)&&adv(b))hit.rally??=name(m);
    const open=o=>!seats.some(e=>e.team!==p.team&&e.orders.def?.i===o.i);
    // Loose Command: I lead a link through while a teammate gets through alone elsewhere.
    if(adv(a)&&a.link!==undefined&&!a.knot&&adv(b)&&b.link===undefined&&b.i!==a.i)hit.loose??=name(m);
    // Open Flank: a teammate is stopped at a guarded spot and I get through an unguarded one.
    if(adv(a)&&open(a)&&b&&!adv(b)&&!open(b)&&b.i!==a.i)hit.flank??=name(m);
    if(linked&&p.tap==='atk'&&m.tap==='atk'&&adv(a)&&adv(b))hit.timing??=name(m);
    if(a&&!adv(a)&&mine.def?.did&&adv(b)&&b.i!==a.i)hit.flexible??=name(m);
    if(mine.def?.did&&adv(b)&&!seats.some(e=>e.team!==p.team&&e.orders.def?.i===b.i))hit.warning??=name(m);
  }
  dots.synergies??={};
  return Object.entries(hit).flatMap(([id,partner])=>{
    const [title,goal]=SYNERGIES[id],s=dots.synergies[id]??={n:0};
    s.goal=goal;s.title=s.n+1>=REVEAL?title:'???';
    if(s.n>=goal)return[];
    s.n++;s.partner=partner;
    lesson[NUDGE[id]]??=.25; // never stacks on a lesson already learned this match
    return s.n===1||s.n===REVEAL||s.n===goal?[{title:s.title,partner,n:s.n,goal}]:[];
  });
}
/* One synergy is active: the player's pick, else the most practised. No veteran status is needed. */
const active=dots=>{
  const got=dots?.synergies||{},has=id=>Object.hasOwn(SYNERGIES,id)&&got[id]?.n>0;
  return has(dots?.active)?dots.active:FIGHT.filter(has).sort((a,b)=>got[b].n-got[a].n)[0];
};
function choose(w,id){
  const d=fixDots(w);
  if(!Object.hasOwn(SYNERGIES,id)||!(d.synergies?.[id]?.n>0))return false;
  d.active=id;return true;
}
/* Small effect that stops growing at level 3. It only applies to a linked attack. */
function boost(seats,wallets,rand=Math.random){
  for(const p of seats){
    const dots=!p.bot&&wallets[p.token]?.dots,a=p.orders.atk,d=p.orders.def,id=dots&&active(dots);
    if(!id||a?.link===undefined)continue;
    const lv=Math.min(3,dots.synergies[id].n);
    if(id==='breakthrough')a.haste=.01*lv; // arrives sooner, so also meets guards sooner
    if(id==='rally'&&a.hurt&&rand()<.02*lv)a.vet=a.rallied=true;
    if(id==='anvil'&&d&&rand()<.02*lv)d.extra=true;
  }
}
/* Personality + XP: the attacker's most-grown trait gives a tiny speed edge when it acts in character.
   Needs 3 drift and 300 XP; level 3 (900 XP) is the ceiling. Never guards, never stacks with a synergy. */
const HABIT={aggression:a=>a.style==='charge',independence:a=>a.link===undefined,support:a=>a.link!==undefined,leadership:a=>a.link!==undefined&&!a.knot};
function temper(seats,wallets){
  for(const p of seats){
    const d=!p.bot&&wallets[p.token]?.dots?.atk,a=p.orders.atk;
    if(!d||!a||d.xp<VETERAN)continue;
    const [trait,v]=Object.entries(d.drift).sort((x,y)=>y[1]-x[1])[0];
    if(v>=3&&HABIT[trait](a))a.haste=Math.max(a.haste||0,.01*Math.min(3,Math.floor(d.xp/VETERAN)));
  }
}
/* One finished match. Drift and bonds come from squad linking. */
function record(w,p,seats,loot=[]){
  // One lesson per trait per match: the link or solo lesson comes first, synergies only fill other traits.
  const dots=fixDots(w),lesson={};
  for(const [k,o] of Object.entries(p.orders)){
    const d=dots[k];if(!d)continue;
    d.xp+=25;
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
