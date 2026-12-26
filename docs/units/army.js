/* Army tab: the ladder, and which unit you field to attack and defend. Looks only. */
const UNITS=[{n:'Runner',xp:0,hat:'helm'},{n:'Pushpin Knight',xp:60,hat:'pin'},{n:'Inkblot Brute',xp:150},{n:'Quill Lancer',xp:400,hat:'quill'}];
const army={atk:0,def:0};
try{Object.assign(army,JSON.parse(localStorage.getItem('inkArmy')))}catch(e){}
const unitFor=k=>{const u=UNITS[army[k]];return u&&wallet.xp>=u.xp?u:UNITS[0]};
const isVet=k=>{const s=(wallet.squad||{})[k];return !!s&&s.r>=2&&!s.hurt};
/* A unit's portrait, shown only in your Army screens. Drawn on the hidden game canvas, copied out, then the game repaints. */
function portrait(u,k,size,vet=isVet(k)){
  const c=document.createElement('canvas');c.width=c.height=size*2;c.style.cssText=`width:${size}px;height:${size}px;background:#efe4c8;border:2px solid #2b1a10;border-radius:10px`;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,160,160);ctx.translate(72,140);ctx.scale(2.15,2.15);
  runner(0,0,k,side?'#2f5bea':'#d92d20',myTier(),u,7,vet);ctx.restore();
  c.getContext('2d').drawImage(ctx.canvas,0,0,160,160,0,0,size*2,size*2);refresh();return c;
}
/* Green ribbon on the units you field now. */
const isActive=u=>unitFor('atk')===u||unitFor('def')===u;
function ribbon(el,u){
  el.querySelector('.ribbon')?.remove();if(!isActive(u))return;
  const r=document.createElement('span');r.className='ribbon';r.textContent='Active';
  r.style.cssText='position:absolute;top:0;right:0;background:#2f6b3a;color:#fff;font:700 9px Georgia,serif;padding:2px 4px;border-radius:0 6px 0 6px;pointer-events:none';
  el.style.position='relative';el.append(r);
}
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
/* Your attacker and defender up large, then every dot. */
function unitPicker(grid=true){
  const box=document.createElement('div'),xp=wallet.xp,next=UNITS.find(u=>u.xp>xp);
  if(!armyOpen()){box.innerHTML=`<b>Command training: ${gamesPlayed()} of ${ARMY_GAMES} matches</b><p>Learn to send your dots first. Choosing units opens after ${armyLeft()} more ${armyLeft()>1?'matches':'match'}.</p>`;return box}
  box.innerHTML=(next?`<b>${next.xp-xp} XP to ${next.n}</b><progress max="${next.xp}" value="${xp}" style="width:100%"></progress>`:'<b>Every unit unlocked</b>')
    +'<div class="duo" style="display:flex;gap:12px;justify-content:center;margin:8px 0"></div><div class="picks"></div><div class="all" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:6px;text-align:center"></div>';
  const duo=box.querySelector('.duo'),all=box.querySelector('.all');
  const show=()=>{duo.textContent='';for(const [k,n] of [['atk','Attacker'],['def','Defender']]){
    const d=document.createElement('div');d.style.cssText='text-align:center';
    d.append(portrait(unitFor(k),k,104),document.createElement('br'),n,document.createElement('br'));
    const s=document.createElement('div');s.setAttribute('role','group');s.setAttribute('aria-label',n);
    UNITS.forEach((u,i)=>{const t=document.createElement('button');t.textContent=u.n;t.disabled=xp<u.xp;t.setAttribute('aria-pressed',unitFor(k)===u);
      t.style.cssText=INK_CARD+'display:block;width:100%;margin:3px 0;padding:4px 8px;border-width:2px;opacity:'+(xp<u.xp?.45:1)+(unitFor(k)===u?';box-shadow:3px 3px 0 #2f5bea':'');
      t.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}show()};s.append(t)});
    d.append(s);duo.append(d);
  }};
  show();
  const cmds=()=>cmdPicker(old=>old.replaceWith(cmds()));box.append(cmds());
  box.append(squadShop());
  if(grid)for(const [k,n,names] of [['atk','Suggested attackers',['Ink','Turbo','Extreme','Fire','Laser']],['def','Suggested defenders',['Solar','Thorn','Align','Ice','Metal']]]){
    const row=document.createElement('div');row.innerHTML=`<b>${n}</b><br>`;row.style.margin='8px 0';
    for(const name of names){
      const i=UNITS.findIndex(u=>u.n===name),u=UNITS[i],b=document.createElement('button'),open=xp>=u.xp;
      b.style.cssText='width:19%;padding:2px;border:0;background:none;color:inherit;font-size:11px';b.disabled=!open;b.style.opacity=open?1:.45;
      b.append(portrait(u,k,48),document.createElement('br'),open?name:`${name} 🔒`);
      b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}show()};row.append(b);
    }
    box.querySelector('.picks').append(row);
  }
  if(grid)renderDotShelf(all,xp,show);
  return box;
}
function armyMenu(){
  const pane=document.getElementById('p-army');pane.textContent='';pane.append(unitPicker());
  if(armyOpen())warCouncil(pane,wallet.dots?.synergies||{},id=>{tx({t:'synergy',id});wallet.dots.active=id;armyMenu()});
}
document.querySelector('[data-p=army]').addEventListener('click',armyMenu);
