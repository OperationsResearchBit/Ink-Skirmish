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
    if(got.length<6)add('div','??? Undiscovered: keep playing with partners');
    add('h4','Doctrine (one slot)');
    for(const id in docs){const b=add('button',(x.doctrine===id?'★ ':'')+docs[id]);b.disabled=x.xp<300;b.onclick=()=>{tx({t:'doctrine',k,id});done()}}
    add('h4','Bonds');for(const [n,b] of Object.entries(x.bonds))add('div',`${n}: ${b.progress}`);
    add('h4','Recent');for(const r of x.recent)add('div',r);
  }
  const c=add('button','Close');c.style.display='block';c.onclick=done;
  host.replaceChildren(d);
}
/* Discovery card, shown after a match. */
function synergyCard(list){
  if(!list?.length)return;
  const d=document.createElement('dialog');d.style.cssText=INK_CARD+'width:min(85vw,340px);text-align:center;font:15px Nunito,sans-serif';
  const add=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;d.append(e);return e};
  for(const s of list){add('h3',s.n>=s.goal?`★ Mastered: ${s.title}`:s.title==='???'?'… Something is forming':`✦ Synergy discovered: ${s.title}`);add('p',`With ${s.partner}. Mastery ${'●'.repeat(s.n)}${'○'.repeat(s.goal-s.n)}`)}
  add('button','Close').onclick=()=>d.close();
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
