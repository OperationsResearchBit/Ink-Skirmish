/* Painter row: banner icon, name and one line of small text. */
(function(B){
B.who=function(text){
  const d=document.createElement('div');d.className='who';
  d.append(B.mini(40,44,x=>B.icon(x,20,22,38)));
  const nm=document.createElement('div'),b=document.createElement('b'),sm=document.createElement('small');
  b.textContent=B.wal.nick||'Painter';sm.textContent=text;nm.append(b,sm);d.append(nm);return d;
};
})(window.BN);
