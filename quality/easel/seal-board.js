/* System: UI. Preview behaviour for the EAS-019 board only. */
(()=>{
const state=new URLSearchParams(location.search).get('state');
const make=(box,html)=>{box.insertAdjacentHTML('beforeend',html);return box.lastElementChild};
const tabs=document.querySelector('.tabs'),dock=document.querySelector('.dock');
['Tactics','Units','Map'].forEach((n,i)=>{
  make(tabs,`<button class="tab" role="tab" aria-selected="${!i}">${n}</button>`).onclick=e=>
    [...tabs.children].forEach(t=>t.setAttribute('aria-selected',t===e.currentTarget));
});
['Attack','Ready','Defend'].forEach(n=>{
  const b=make(dock,`<button class="seal" aria-pressed="${n==='Attack'}">${SEAL_ART(n)}<span>${n}</span></button>`);
  if(state==='disabled'&&n!=='Attack')b.disabled=true;
  if(state==='pressed'&&n==='Ready')b.classList.add('pressed');
  if(n!=='Ready')b.onclick=()=>[...dock.children].forEach(s=>s.id!=='r'&&s.setAttribute('aria-pressed',s===b));
  else{b.id='r';b.removeAttribute('aria-pressed')}
});
})();
