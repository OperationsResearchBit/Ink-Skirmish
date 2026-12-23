/* Build your army: tap a face to change who it is, rename, and pick an earned accent. */
function armyBuilder(){
  const d=document.createElement('dialog'),tier=myTier();
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;max-height:85vh';
  d.innerHTML='<b>Build your army</b><br><small>Tap a face to change it.'+(tier?'':' Accents unlock at 60 XP.')+'</small>';
  d.append(unitPicker(false));
  squad.forEach(s=>{
    const row=document.createElement('div'),c=document.createElement('canvas'),n=document.createElement('input'),a=document.createElement('button');
    row.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';c.width=72;c.height=88;
    const draw=()=>{const g=c.getContext('2d');g.save();g.fillStyle='#cbb48d';g.fillRect(0,0,72,88);g.translate(36,35);g.scale(1.3,1.3);bust(g,s.f,ACCENTS[s.a],tier);g.restore()};
    c.onclick=()=>{let k=s.f;do k=(k+1)%CAST.length;while(!owns(k)&&k!==s.f);s.f=k;draw()};
    n.value=s.n;n.maxLength=10;n.size=10;n.setAttribute('aria-label','Name');n.oninput=()=>s.n=n.value;
    const keys=Object.keys(ACCENTS);a.disabled=!tier;a.setAttribute('aria-label','Accent');a.textContent=s.a;
    a.style.cssText=INK_CARD+'border-width:2px;padding:6px 10px';
    a.onclick=()=>{s.a=keys[(keys.indexOf(s.a)+1)%keys.length];a.textContent=s.a;draw()};
    draw();row.append(c,n,a);d.append(row);
  });
  CAST.forEach((p,i)=>{
    if(owns(i))return;const [coins,xp]=cost(i),b=document.createElement('button'),ok=wallet.coins>=coins&&wallet.xp>=xp;
    b.style.cssText='display:block;margin:6px 0;width:100%';b.textContent=`Unlock ${p.n}: ${coins} coins`+(xp?`, ${xp} XP`:'')+(ok?'':` (have ${wallet.coins})`);b.disabled=!ok;
    b.onclick=()=>{tx({t:'buy',k:'cast',i});b.textContent='Unlocking...';d.onclose=()=>d.remove();d.close();setTimeout(armyBuilder,700)};d.append(b);
  });
  const done=document.createElement('button');done.textContent='Done';done.onclick=()=>d.close();
  d.append(done);d.onclose=()=>{saveSquad();d.remove();refresh()};
  document.body.append(d);d.showModal();
}
