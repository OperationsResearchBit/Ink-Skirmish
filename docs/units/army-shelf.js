/* Dot shelf: every unit in the one UNITS registry. Tap a dot to inspect it or field it. Looks only. */
function renderDotShelf(host,xp,changed){
  const css=document.createElement('style');
  css.textContent='.dot-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:10px;max-height:40vh;overflow-y:auto;padding:12px;background:#392b20;border:3px solid #78583b;border-radius:10px}.dot-shelf button{aspect-ratio:1;padding:0;display:grid;place-items:center;background:#e8d8b5;border:1px solid #aa9069;border-radius:8px}.dot-shelf button:focus-visible,.dot-shelf button[aria-pressed=true]{outline:3px solid #c59a46;outline-offset:2px}';
  const info=document.createElement('div'),shelf=document.createElement('div');shelf.className='dot-shelf';
  info.setAttribute('aria-live','polite');info.textContent='Tap a dot to inspect it.';info.style.margin='8px 0';
  const inspect=(u,i)=>{
    const open=xp>=u.xp,name=document.createElement('b');name.textContent=open?u.n:`${u.n} · unlocks at ${u.xp} XP`;
    info.replaceChildren(name,document.createElement('br'),portrait(u,'atk',64,false),portrait(u,'atk',64,true));
    if(open)for(const [k,n] of [['atk','attacker'],['def','defender']]){
      const b=document.createElement('button');b.textContent=`Field as ${n}`;b.style.cssText=INK_CARD+'margin:4px;padding:8px';
      b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}changed();[...shelf.children].forEach((x,j)=>ribbon(x,UNITS[j]))};info.append(b);
    }
  };
  UNITS.forEach((u,i)=>{
    const b=document.createElement('button'),c=portrait(u,i%2?'def':'atk',40,false);
    b.type='button';b.setAttribute('aria-label',u.n);b.title=u.n;c.style.border='0';if(xp<u.xp){c.style.opacity=.35;c.style.filter='grayscale(1)'}
    b.append(c);ribbon(b,u);b.onclick=()=>{for(const x of shelf.children)x.setAttribute('aria-pressed',x===b);inspect(u,i)};shelf.append(b);
  });
  host.append(css,shelf,info);
}
