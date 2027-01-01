/* System: UI. Pre-match Muster card. */
(()=> {
  const root=document.createElement('div');
  root.id='muster-layer';
  root.innerHTML='<button id="muster-reopen" type="button" hidden>Muster</button><section id="muster-card" hidden aria-label="Match muster" role="dialog" aria-modal="false"><header><strong>FIELD MUSTER</strong><button id="muster-close" type="button" aria-label="Close muster">×</button></header><div id="muster-teams"></div><button id="muster-more" type="button"></button><p class="muster-foot">Human players and AI bots are labelled separately.</p></section>';
  document.body.append(root);
  const card=root.querySelector('#muster-card'),teams=root.querySelector('#muster-teams'),close=root.querySelector('#muster-close'),reopen=root.querySelector('#muster-reopen');
  let active=false,side=0,watch;
  const more=root.querySelector('#muster-more');
  const brief=on=>{card.classList.toggle('brief',on);more.textContent=on?'Rules and roster':'Show less'};
  more.onclick=()=>brief(!card.classList.contains('brief'));
  function place(){const top=document.getElementById('htop'),dock=document.getElementById('hdock');root.style.top=(top?.offsetHeight||0)+'px';root.style.bottom=(dock?.offsetHeight?dock.offsetHeight+24:0)+'px'}
  function show({muster:roster,team:mine=0,hint}){
    if(!Array.isArray(roster))return;
    active=true;side=mine;INK.musterRender(teams,roster,side);INK.musterBrief(teams,hint);brief(true);
    const low=innerHeight<(location.search.includes('muster=open')?501:800);card.hidden=low;reopen.hidden=!low; // short screens: the card would cover the map
    if(!watch){watch=new ResizeObserver(place);for(const id of ['htop','hdock']){const e=document.getElementById(id);if(e)watch.observe(e)}}
    place();
  }
  function hide(){active=false;card.hidden=true;reopen.hidden=true}
  const tuck=()=>{if(active&&!card.hidden){card.hidden=true;reopen.hidden=false}};
  close.onclick=tuck;
  reopen.onclick=()=>{if(active){card.hidden=false;reopen.hidden=true}};
  window.Muster={show,hide,tuck};
})();
