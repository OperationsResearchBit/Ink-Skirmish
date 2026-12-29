/* System: UI. Attacker and defender selection controls. */
function armyFieldChoices(duo,xp,show){
  duo.textContent='';
  for(const [k,n] of [['atk','Attacker'],['def','Defender']]){
    const d=document.createElement('div');d.style.cssText='text-align:center';
    d.append(portrait(unitFor(k),k,104),document.createElement('br'),n,document.createElement('br'));
    const s=document.createElement('div');s.setAttribute('role','group');s.setAttribute('aria-label',n);
    UNITS.forEach((u,i)=>{
      const t=document.createElement('button');t.textContent=u.n;t.disabled=xp<u.xp;t.setAttribute('aria-pressed',unitFor(k)===u);
      t.style.cssText=INK_CARD+'display:block;width:100%;margin:3px 0;padding:4px 8px;border-width:2px;opacity:'+(xp<u.xp?.45:1)+(unitFor(k)===u?';box-shadow:3px 3px 0 #2f5bea':'');
      t.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}show()};
      s.append(t);
    });
    d.append(s);duo.append(d);
  }
}
