/* System: UI. Render both teams and identify humans versus AI bots. */
INK.musterRender=function(teams,roster,mine=0){
  teams.replaceChildren();
  [0,1].forEach(side=>{
    const players=roster?.[side]?.players||[],humans=players.filter(p=>!p.bot).length,bots=players.filter(p=>p.bot).length;
    const group=document.createElement('section');group.className='muster-team';
    const h=document.createElement('h3');h.textContent=(side===mine?'✦ YOUR TEAM':'✦ OPPONENTS')+' · '+humans+' HUMAN / '+bots+' BOTS';group.append(h);
    players.slice(0,5).forEach(p=>{
      const item=document.createElement('div');item.className='muster-player';
      const cv=document.createElement('span');if(!p.bot)INK.musterBanner(cv,p.banner);else cv.textContent='♟';
      const copy=document.createElement('div');copy.className='muster-copy';
      const name=document.createElement('div');name.className='muster-name';name.textContent=p.name|| (p.bot?'Bot':'Painter');
      const mark=document.createElement('span');mark.className=p.bot?'muster-bot':'muster-human';mark.textContent=p.bot?'BOT':'HUMAN';name.append(mark);
      const meta=document.createElement('div');meta.className='muster-meta';
      meta.textContent=p.bot?'AI-controlled opponent':([p.tier,p.distinctions?.join(' · ')].filter(Boolean).join(' · ')||'New painter');
      const play=document.createElement('div');play.className='muster-style';play.textContent=p.bot?'':(p.playstyle||'Balanced');
      copy.append(name,meta,play);item.append(cv,copy);group.append(item);
    });
    teams.append(group);
  });
};
