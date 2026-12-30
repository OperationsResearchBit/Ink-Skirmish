/* System: UI. Preview behaviour for the EAS-019 board only. */
(()=>{
const state=new URLSearchParams(location.search).get('state');
const make=(box,html)=>{box.insertAdjacentHTML('beforeend',html);return box.lastElementChild};
const dock=document.querySelector('.dock');
['Attack','Ready','Defend'].forEach(n=>{
  const b=make(dock,`<button class="seal" aria-pressed="${n==='Attack'}">${SEAL_ART(n)}<span>${n}</span></button>`);
  if(state==='disabled'&&n!=='Attack')b.disabled=true;
  if(state==='pressed'&&n==='Ready')b.classList.add('pressed');
  if(n!=='Ready')b.onclick=()=>[...dock.children].forEach(s=>s.matches('.seal:not(#r)')&&s.setAttribute('aria-pressed',s===b));
  else{b.id='r';b.removeAttribute('aria-pressed')}
});
make(dock,'<button class="side">⚙</button>').setAttribute('aria-label','Options');
dock.insertAdjacentHTML('afterbegin','<button class="side">▲<br>Units</button>');
})();
