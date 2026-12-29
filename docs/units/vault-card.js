/* Reusable Codex unit card. */
INK.vaultCard=function(u,i,parent,redraw,el,deployed,saveDeploy){
    const c=el('div','',parent);c.className='card';c.append(portrait(u,'atk',56,false));el('div',u.n,c).style.fontWeight=700;ribbon(c,u);
    const field=el('button',deployed.includes(i)?'Remove from six':'Add to six',c);
    field.disabled=wallet.xp<u.xp||(!deployed.includes(i)&&deployed.length>=6);
    field.setAttribute('aria-pressed',String(deployed.includes(i)));
    field.onclick=()=>INK.vaultToggleDeploy(i,deployed,saveDeploy,redraw);
    if(wallet.xp<u.xp){el('small',`Unlocks at ${u.xp} XP`,c);return}
    for(const [k,label] of [['atk','Attack'],['def','Guard']]){
      const b=el('button',label,c);b.setAttribute('aria-pressed',unitFor(k)===u);
      b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}redraw()};
    }
};
