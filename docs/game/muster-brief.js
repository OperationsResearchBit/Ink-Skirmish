/* System: UI. Field Muster opening: your two orders, the scout note and the lane rule. Text only. */
INK.musterBrief=function(teams,hint){
  let box=document.getElementById('muster-brief');
  if(!box){
    const st=document.createElement('style');st.textContent='#muster-card.brief #muster-teams,#muster-card.brief .mb-more,#muster-reopen[hidden]~#muster-hint,#muster-card:not([hidden])~#muster-hint{display:none}';document.head.append(st);
    box=document.createElement('div');box.id='muster-brief';box.style.cssText='padding:6px 4px 0;font-size:13px;line-height:1.35';teams.before(box)}
  const scout=String(hint||'').replace(/^(Ranked match\. |Unranked\. )/,'');
  let peek=document.getElementById('muster-hint'); // scout line stays visible while the card is folded
  if(!peek){peek=document.createElement('div');peek.id='muster-hint';peek.style.cssText='position:absolute;top:6px;left:8px;right:86px;background:#f4e8cb;border-left:3px solid #b08935;padding:3px 8px;font-size:12px;line-height:1.25';document.getElementById('muster-layer').append(peek)}
  peek.textContent=scout;peek.hidden=!scout;
  const tip=/all out on attack/.test(scout)?'These bots like to attack: guard a spot you cannot lose.'
    :/dig in and guard/.test(scout)?'These bots like to guard: vary the side you attack from.'
    :/spread their squads/.test(scout)?'These bots spread out: pick a spot to fight for.':'';
  const line=(text,css)=>{const e=document.createElement('div');e.textContent=text;e.style.cssText='margin:0 0 6px;'+(css||'');return e};
  const more=line('Attack: the tip picks the spot, the side you come in from picks the lane. Defend: the middle of your line picks both. A defender usually stops one attacker on its side.');
  const extra=tip?[line(tip)]:[];for(const e of [more,...extra])e.className='mb-more';
  box.replaceChildren(line('Draw one ATTACK and one DEFEND, then tap READY.','font-weight:900;font-size:14px'),
    ...(scout?[line(scout,'border-left:3px solid #b08935;padding-left:8px;font-size:12px')]:[]),more,...extra);
};
