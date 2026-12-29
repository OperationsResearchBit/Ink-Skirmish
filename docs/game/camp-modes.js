/* System: UI. Campaign Attack and Defend buttons; the active order mode stays highlighted. */
function campModes(btn,sc,me,mode,pick){
  for(const [m,l] of [['a','Attack'],['d','Defend']]){
    const b=btn(`${l} ${sc[m]-campSum(me[m])} left`,()=>pick(m));
    b.setAttribute('aria-pressed',mode===m);
    if(mode===m)b.style.cssText+=';background:#2b2b2b;color:#fff';
  }
}
