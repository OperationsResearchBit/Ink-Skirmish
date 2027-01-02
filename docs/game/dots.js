/* Army shelf and dot personality page, shown inside the HUD tray. Reads wallet.dots from the server. */
function dotPage(host,done,k='atk'){
  const d=document.createElement('div');d.id='dotpage';d.style.cssText=INK_CARD+'padding:8px 12px;font:14px Nunito,sans-serif';
  const add=(tag,text,to=d)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
  const names={atk:'Attacker',def:'Guard'},docs={mentors_call:'Mentor’s Call',last_stand:'Last Stand',coordinated:'Coordinated',independent:'Independent'};
  for(const id in names){const b=add('button',(id===k?'● ':'○ ')+names[id]);b.onclick=()=>dotPage(host,done,id)}
  const x=wallet.dots?.[k];
  if(!x)add('p','Finish a match online to start this dot’s story.');
  else{
    dotDetails(add,x,k,names,docs,done);
  }
  const c=add('button','Close');c.style.display='block';c.onclick=done;
  host.replaceChildren(d);
}
/* Discovery card, shown after a match. */
function synergyCard(list){
  if(!list?.length)return;
  const d=document.createElement('dialog');d.className='synergy';d.style.cssText=INK_CARD+'width:min(85vw,340px);text-align:center;font:15px Nunito,sans-serif';
  const add=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;d.append(e);return e};
  for(const s of list){add('h3',s.n>=s.goal?`★ Mastered: ${s.title}`:s.title==='???'?'… Something is forming':`✦ Synergy discovered: ${s.title}`);add('p',`With ${s.partner}. Mastery ${'●'.repeat(s.n)}${'○'.repeat(s.goal-s.n)}`)}
  const x=add('button','Close');x.style.cssText=INK_CARD+'min-width:120px;min-height:44px;font:900 15px Nunito,sans-serif';x.onclick=()=>d.close();
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
