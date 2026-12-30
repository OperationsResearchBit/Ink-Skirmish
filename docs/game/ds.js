/* System: UI. Render personality, synergy and doctrine details for one dot. */
function dotDetails(add,x,k,names,docs,done){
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
    askToggle(add,x,k,done);
    add('h4','Bonds');for(const [n,b] of Object.entries(x.bonds))add('div',`${n}: ${b.progress}`);
    add('h4','Recent');for(const r of x.recent)add('div',r);
}
