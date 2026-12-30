/* System: UI. Draws the Player vs hub. Text only goes in through textContent. */
const HOW=['Player vs matches count only with a real opponent. Bots fill empty seats.','Play Now and 5v5 rooms never change your rating.','Everyone starts at 1000. Five rated matches place you on the ladder.','Rising: rating gained over your stored rated matches, up to 20.','Teams fill by headcount, not skill.'];
function hubDraw(){
  const add=(tag,text,to=hub)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
  const btn=(text,f,to)=>{const b=add('button',text,to);b.type='button';b.style.cssText='min-height:44px;margin:3px;padding:0 12px;font:900 13px Nunito,sans-serif';b.onclick=f;return b};
  hub.replaceChildren();add('h3','Player vs. (ranked)');
  const d=hubData,you=d?.you;
  if(you)add('p',`You: ${you.pos?'#'+you.pos:`placing ${you.games} of ${d.placement}`} · ${you.tier} ${you.r}`);
  const foot=add('div','');
  btn('Find a ranked match',()=>{hub.close();playRanked()},foot);btn('Close',()=>hub.close(),foot);
  const tabs=add('div','');
  for(const [id,n] of [['top','Standings'],['rising','Rising'],['how','How it works']]){const t=btn(n,()=>hubShow(id),tabs);t.setAttribute('aria-pressed',hubTab===id);if(hubTab===id)t.style.borderBottom='4px solid #9a7422'}
  if(hubTab==='how')HOW.forEach(t=>add('p',t));
  else if(!d||d.sort!==hubTab)add('p','Reading the roll…');
  else{
    if(!d.rows.length)add('p','No one is placed yet. Be the first.');
    for(const r of d.rows)add('div',`${r.pos}. ${r.nick} · ${r.tier} ${r.r} · ${r.gain>0?'+':''}${r.gain}`).style.cssText='padding:5px 0;border-bottom:1px solid #c9b98f';
    if(d.page>0)btn('Previous',()=>hubShow(hubTab,d.page-1));
    if(d.page<d.pages-1)btn('Next',()=>hubShow(hubTab,d.page+1));
  }
}
