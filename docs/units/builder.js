/* Build your army: tap a face to change who it is, rename, and pick an earned accent. */
function armyBuilder(){
  const d=document.createElement('dialog'),tier=myTier();
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;max-height:85vh';
  d.innerHTML='<b>Build your army</b><br><small>Tap a face to change it.'+(tier?'':' Accents unlock at 60 XP.')+'</small>';
  squad.forEach(s=>{
    const row=document.createElement('div'),c=document.createElement('canvas'),n=document.createElement('input'),a=document.createElement('select');
    row.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';c.width=72;c.height=88;
    const draw=()=>{const g=c.getContext('2d');g.save();g.fillStyle='#cbb48d';g.fillRect(0,0,72,88);g.translate(36,35);g.scale(1.3,1.3);bust(g,s.f,ACCENTS[s.a],tier);g.restore()};
    c.onclick=()=>{s.f=(s.f+1)%CAST.length;draw()};
    n.value=s.n;n.maxLength=10;n.size=10;n.setAttribute('aria-label','Name');n.oninput=()=>s.n=n.value;
    for(const k in ACCENTS)a.add(new Option(k,k,false,k===s.a));
    a.disabled=!tier;a.setAttribute('aria-label','Accent');a.onchange=()=>{s.a=a.value;draw()};
    draw();row.append(c,n,a);d.append(row);
  });
  const done=document.createElement('button');done.textContent='Done';done.onclick=()=>d.close();
  d.append(done);d.onclose=()=>{saveSquad();d.remove();refresh()};
  document.body.append(d);d.showModal();
}
