/* System: UI. War Council synergy map and selection panel. */
/* War Council: the Army tab's meta shelf. One personality's links at a time; tap a developed or forming one to make it active. */
const LINKS={Leadership:['loose','rally'],Scout:['warning','flank'],Opportunist:['flank','breakthrough'],Aggressive:['anvil','breakthrough']};
const META={anvil:['Anvil & Hammer'],breakthrough:['Breakthrough','No battle effect for now'],rally:['Rallying Bond'],
  warning:['Early Warning'],flank:['Open Flank','Weak to: Flexible Formation'],loose:['Loose Command']};
const STYLES=[['loose','warning','Coordinated but cautious'],['anvil','breakthrough','Sustained pressure']];
function warCouncil(d,got,pick){
  const el=(tag,text,to=d)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
  const grown=id=>got[id]?.n>=3; // the same point where a synergy's name is revealed
  el('h4','War Council');
  const style=STYLES.find(([a,b])=>grown(a)&&grown(b));
  const names=Object.keys(got).filter(grown).map(id=>got[id].title);
  el('div',style?`Army style: ${style[2]}`:names.length>1?`Army style: ${names.join(' + ')}`:'Develop two synergies to form an army style.');
  for(const [trait,ids] of Object.entries(LINKS)){
    const box=el('details','');box.name='council';el('summary',trait,box).style.cssText='min-height:44px;line-height:44px;cursor:pointer'; // one open at a time
    for(const id of ids){
      const [title,weak]=META[id];
      const n=got[id]?.n,b=el(n?'button':'div',`${wallet.dots?.active===id?'★ ':''}${title}: ${grown(id)?'developed':n?'forming':'undiscovered'}`,box);
      if(n){b.style.cssText='display:block;min-height:44px';b.onclick=()=>pick(id)}
      if(weak)el('small',weak,box);
    }
  }
}

