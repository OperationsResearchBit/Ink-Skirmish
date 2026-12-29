/* System: UI. Pre-match Muster card. */
/* Dismissible pre-match roster. It is an informational overlay; the uncovered board stays interactive. */
(()=> {
  const root=document.createElement('div');
  root.id='muster-layer';
  root.innerHTML='<button id="muster-reopen" type="button" hidden>Muster</button><section id="muster-card" hidden aria-label="Match muster" role="dialog" aria-modal="false"><header><strong>FIELD MUSTER</strong><button id="muster-close" type="button" aria-label="Close muster">×</button></header><div id="muster-teams"></div><p class="muster-foot">Your teams are set. Draw your orders when ready.</p></section>';
  document.body.append(root);

  const card=root.querySelector('#muster-card'),teams=root.querySelector('#muster-teams'),close=root.querySelector('#muster-close'),reopen=root.querySelector('#muster-reopen');
  let active=false;


  // Keep the card and its buttons between the status bar and the order tray, which sit above this layer.
  let watch;
  function place(){
    const top=document.getElementById('htop'),dock=document.getElementById('hdock');
    root.style.top=(top?.offsetHeight||0)+'px';
    root.style.bottom=(dock?.offsetHeight?dock.offsetHeight+24:0)+'px'; // 24px: the tray tab sticks up
  }
  function show(roster){
    if(!Array.isArray(roster))return;
    active=true;INK.musterRender(teams,roster);card.hidden=false;reopen.hidden=true;
    if(!watch){watch=new ResizeObserver(place);for(const id of ['htop','hdock']){const e=document.getElementById(id);if(e)watch.observe(e)}}
    place();
  }
  function hide(){active=false;card.hidden=true;reopen.hidden=true}
  close.onclick=()=>{card.hidden=true;reopen.hidden=false};
  reopen.onclick=()=>{if(active){card.hidden=false;reopen.hidden=true}};
  window.Muster={show,hide};
})();
