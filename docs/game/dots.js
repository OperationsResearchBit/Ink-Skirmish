/* Army shelf and dot personality page, shown inside the HUD tray. Reads wallet.dots from the server. */
function dotPage(host,done,k='atk'){
  const d=document.createElement('div');d.id='dotpage';d.style.cssText=INK_CARD+'padding:8px 12px;font:14px Nunito,sans-serif';
  const add=(tag,text,to=d)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
  const names={atk:'Attacker',def:'Guard'},docs={mentors_call:'Mentor’s Call',last_stand:'Last Stand',coordinated:'Coordinated',independent:'Independent'};
  for(const id in names){const b=add('button',(id===k?'● ':'○ ')+names[id]);b.onclick=()=>dotPage(host,done,id)}
  const x=wallet.dots?.[k];
  if(!x)add('p','Finish a match online to start this dot’s story.');
  else{
    add('h3',`${names[k]} · ${x.xp>=300?'Veteran':'Recruit'} · ${x.xp} XP`);
    for(const t in x.origin){const v=x.drift[t];add('div',`${t[0].toUpperCase()+t.slice(1)} ${x.origin[t]} → ${x.origin[t]+v} (${v<0?'':'+'}${v})`)}
    add('h4','Labels');add('div',x.labels?.join(', ')||'None yet');
    add('h4','Synergy (one active)');const got=Object.entries(wallet.dots.synergies||{});
    const fight=['anvil','breakthrough','rally'],best=got.filter(e=>fight.includes(e[0])).sort((a,b)=>b[1].n-a[1].n)[0]?.[0],on=wallet.dots.active||best;
    for(const [id,s] of got){const b=add('button',`${id===on?'★ ':''}${s.title} ${'●'.repeat(s.n)}${'○'.repeat(s.goal-s.n)} with ${s.partner}${fight.includes(id)?'':' · personality only'}`);b.style.display='block';b.onclick=()=>{tx({t:'synergy',id});done()}}
    if(got.length<8)add('div','??? Undiscovered: keep playing with partners');
    add('h4','Doctrine (one slot)');
    for(const id in docs){const b=add('button',(x.doctrine===id?'★ ':'')+docs[id]);b.disabled=x.xp<300;b.onclick=()=>{tx({t:'doctrine',k,id});done()}}
    add('h4','Terrain affinity (one, used by your attacker)');
    for(const [id,n,t] of [['forest','Forest','sees through forest, small chance to hit harder'],['hill','Mountain','a little faster'],['road','Road','stronger links']]){const b=add('button',`${wallet.dots.affinity===id?'★ ':''}${n}: ${t} · marched ${x.terrain?.[id]||0}`);b.style.display='block';b.onclick=()=>{tx({t:'affinity',id});done()}}
    add('h4','Bonds');for(const [n,b] of Object.entries(x.bonds))add('div',`${n}: ${b.progress}`);
    add('h4','Recent');for(const r of x.recent)add('div',r);
  }
  const c=add('button','Close');c.style.display='block';c.onclick=done;
  host.replaceChildren(d);
}
/* War Council: the Army tab's meta shelf. One personality's links at a time; tap a developed or forming one to make it active. */
const LINKS={Leadership:['loose','rally'],Scout:['warning','flank'],Opportunist:['flank','breakthrough'],Aggressive:['anvil','breakthrough']};
const META={anvil:['Anvil & Hammer'],breakthrough:['Breakthrough'],rally:['Rallying Bond','Weak to: sustained Breakthrough'],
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
    const box=el('details','');box.name='council';el('summary',trait,box); // one open at a time
    for(const id of ids){
      const [title,weak]=META[id];
      const n=got[id]?.n,b=el(n?'button':'div',`${wallet.dots?.active===id?'★ ':''}${title}: ${grown(id)?'developed':n?'forming':'undiscovered'}`,box);
      if(n){b.style.display='block';b.onclick=()=>pick(id)}
      if(weak)el('small',weak,box);
    }
  }
}
/* Discovery card, shown after a match. */
function synergyCard(list){
  if(!list?.length)return;
  const d=document.createElement('dialog');d.className='synergy';d.style.cssText=INK_CARD+'width:min(85vw,340px);text-align:center;font:15px Nunito,sans-serif';
  const add=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;d.append(e);return e};
  for(const s of list){add('h3',s.n>=s.goal?`★ Mastered: ${s.title}`:s.title==='???'?'… Something is forming':`✦ Synergy discovered: ${s.title}`);add('p',`With ${s.partner}. Mastery ${'●'.repeat(s.n)}${'○'.repeat(s.goal-s.n)}`)}
  add('button','Close').onclick=()=>d.close();
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
