/* System: UI. Render the two-team pre-match roster. */
INK.musterRender=function(teams,roster){

    teams.replaceChildren();
    [0,1].forEach((side)=>{
      const group=document.createElement('section');group.className='muster-team';
      const h=document.createElement('h3');h.textContent=side===0?'✦ TEAM 1':'✦ TEAM 2';group.append(h);
      (roster?.[side]?.players||[]).slice(0,5).forEach(p=>{
        const item=document.createElement('div');item.className='muster-player';
        const cv=document.createElement('span');if(!p.bot)INK.musterBanner(cv,p.banner);else cv.textContent='♟';
        const copy=document.createElement('div');copy.className='muster-copy';
        const name=document.createElement('div');name.className='muster-name';name.textContent=p.name|| (p.bot?'Bot':'Painter');
        if(p.bot){const mark=document.createElement('span');mark.className='muster-bot';mark.textContent='BOT';name.append(mark)}
        const meta=document.createElement('div');meta.className='muster-meta';
        meta.textContent=p.bot?'Automated squad':([p.tier,p.distinctions?.join(' · ')].filter(Boolean).join(' · ')||'New painter');
        const play=document.createElement('div');play.className='muster-style';play.textContent=p.bot?'':(p.playstyle||'Balanced');
        copy.append(name,meta,play);item.append(cv,copy);group.append(item);
      });
      teams.append(group);
    });
};
