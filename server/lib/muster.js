/* Safe, minimal pre-match roster projection. Never expose wallet or progression records. */
const {DOCTRINES,SYNERGIES,TRAITS}=require('./strategy/data');
const {fix}=require('./wallet');
const {TIERS}=require('./ladder');
const synergies=require('./strategy/synergies');
const TRAIT_STYLE={leadership:'Leadership-led',aggression:'Aggressive',independence:'Independent',support:'Supportive'};
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,n);
function bannerOf(b){
  b=b&&typeof b==='object'?b:{};
  const num=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
  return {color:num(b.color,5),pattern:num(b.pattern,4),emblem:num(b.emblem,4),skin:num(b.skin,3)};
}
function styleOf(dots){
  const atk=dots?.atk||{},def=dots?.def||{},d=atk.doctrine?atk:def.doctrine?def:atk;
  const doctrine=DOCTRINES[d.doctrine]||'';
  const active=synergies.active(dots),synergy=active&&SYNERGIES[active]?.[0]||'';
  const traits=TRAITS.map(t=>[t,(d.origin?.[t]||0)+(d.drift?.[t]||0)]).sort((a,b)=>b[1]-a[1]);
  const base=doctrine||TRAIT_STYLE[traits[0]?.[0]]||'Balanced';
  return clean(synergy?base+' · '+synergy:base,48);
}
function build(seats,wallets){
  return [0,1].map(team=>({
    team,
    players:seats.filter(s=>s&&s.team===team).map(s=>{
      if(s.bot)return {bot:true,name:clean(s.name||'Bot',24)};
      const w=fix(wallets[s.token]||(wallets[s.token]={coins:0,xp:0}));
      const dots=w.dots||{},labels=[...new Set([...(dots.atk?.labels||[]),...(dots.def?.labels||[])])].filter(x=>typeof x==='string').slice(0,2);
      return {bot:false,name:clean(w.nick||s.name||'Painter',24),banner:bannerOf(w.banner),
        tier:clean(TIERS.filter(([min])=>(w.ladder?.r??1000)>=min).at(-1)?.[1]||'Recruit',24),distinctions:labels.map(x=>clean(x,20)),
        playstyle:styleOf(dots)};
    })
  }));
}
module.exports={build};
