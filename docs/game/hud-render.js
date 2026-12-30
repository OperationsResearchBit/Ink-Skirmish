/* System: UI. HUD action definitions and rendering. */
INK.hudActions=function(c){return {
plan:()=>[['Attack',c.attack,c.attackSelected()],['Ready',c.ready],['Defend',c.defend,c.defendSelected()]],
radio:()=>[],
done:()=>[['Play again',c.play],['Share',c.share],['Home',c.home]]
};};

INK.hudRender=function(base,$,getState,set,sheet,acts,ART,drawer){
  let key='',phase='';
  return function(){
    base();
    const state=getState();
    if(state!=='plan'&&$('ostrip'))$('ostrip').hidden=true; // planning is over
    if(state==='radio'&&phase!=='radio')set('collapsed'); // battle starts: clear the view
    phase=state;
    const on=state in acts;
    document.documentElement.classList.toggle('battle',on);
    if(!on){key='';set('collapsed');const t=$('vault-tray');if(t.parentElement!==document.body){t.hidden=true;document.body.append(t)}return}
    const text=(a,b)=>[...sheet.children].filter(e=>e.offsetTop>=a&&e.offsetTop<b&&!e.classList.contains('wax')).map(e=>e.textContent).filter(Boolean).join('\n');
    $('htop').textContent=text(90,240);
    $('htext').textContent=text(750,900);
    const list=[...acts[state](),['Units',()=>set(drawer.state()==='collapsed'?'peek':'collapsed')],['⚙',()=>{set('collapsed');$('gear').click()}]],k=list.map(a=>a[0]+a[2]).join();
    if(k===key)return; // don't rebuild under a finger
    key=k;
    $('hrow').replaceChildren(...[...list.filter(a=>a[0]==='Units'),...list.filter(a=>a[0]!=='Units')].map(([n,f,sel])=>{
      const b=document.createElement('button'),side=n==='Units'||n==='⚙';
      const seal=window.SEAL_ART&&/^(Attack|Ready|Defend)$/.test(n);
      b.innerHTML=(seal?SEAL_ART(n):ART[n]||'')+(n==='⚙'?'':`<span>${n}</span>`);
      b.className=(side?'side':{Attack:'atk',Defend:'def',Ready:'ready'}[n]||'')+(sel?' on':'')+(seal?' seal':'');
      if(seal&&n!=='Ready')b.setAttribute('aria-pressed',!!sel);
      if(n==='⚙')b.setAttribute('aria-label','Options');
      b.onclick=()=>{(seal?SND.thud:Sound.tap)();f()};return b}));
  };
};
