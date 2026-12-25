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
/* One finished match: what each of this player's dots actually did beside teammates. */
function record(w,p,seats){
  const dots=fixDots(w);
  for(const [k,o] of Object.entries(p.orders)){
    const d=dots[k];if(!d)continue;
    const near=seats.filter(s=>s!==p&&s.team===p.team&&Object.values(s.orders).some(x=>x.i===o.i));
    d.xp+=25;
    if(near.length){
      applyDrift(d,'support',.5);applyDrift(d,'independence',-.5);
      const n=near[0].name||near[0].nick||'Ally',b=Object.hasOwn(d.bonds,n)?d.bonds[n]:(d.bonds[n]={progress:0,interactions:0});
      b.interactions++;b.progress=Math.min(100,b.progress+4);
      d.recent.unshift(`Fought alongside ${n}.`);
      const keep=Object.entries(d.bonds).sort((a,c)=>c[1].progress-a[1].progress).slice(0,5);d.bonds=Object.fromEntries(keep);
    }else{applyDrift(d,'independence',.5);d.recent.unshift('Held an objective alone.')}
    if(k==='atk')applyDrift(d,'aggression',.25);
    d.recent.length=Math.min(d.recent.length,3);
  }
}
module.exports={fixDots,applyDrift,equip,record,DOCTRINES,VETERAN,CAP};
