/* System: UI. Permission for a veteran dot to ask HQ for an ability (EAS-024). Off by default; the server decides. */
function askToggle(add,x,k,done){
  add('h4','Ability requests');
  const b=add('button',x.ask?'★ This dot may ask: on':'This dot may ask: off');
  b.disabled=x.xp<300;b.setAttribute('aria-pressed',!!x.ask);
  b.onclick=()=>{tx({t:'ask',k,on:!x.ask});done()};
  add('div',x.xp<300?'Veterans only (300 XP).':'Only when you have picked no ability: HQ may then give one when this dot reports an attack. You need a defense line.');
}
