/* Full-screen skirmish: the battlefield fills the screen; orders and reports live in HTML bars with a slide-up drawer. */
(()=>{
  const css=document.createElement('style');
  css.textContent=HUD_CSS;
  document.head.append(css);
  document.body.insertAdjacentHTML('beforeend',`<div class="hud" id="htop"></div><div class="hud" id="hdock"><button id="htab" aria-expanded="false" aria-label="Slide the tray"><svg viewBox="0 0 148 23" aria-hidden="true"><path d="M0,23C22,23 24,1.5 44,1.5H104C124,1.5 126,23 148,23" fill="#f4e8cb" stroke="#6e543c" stroke-width="1.5"/></svg><span>⌃</span></button><div id="hmore"><div><p id="htext"></p><label id="hzoom">Zoom <input type="range" min="1" max="1.4" step="0.05"> <output></output></label></div></div><div id="hrow"></div></div>`);
  const dock=$('hdock'),tab=$('htab');
  const range=document.querySelector('#hzoom input'),out=document.querySelector('#hzoom output');
  const zoom=v=>{window.inkZoom=+v;range.value=v;out.textContent=(+v).toFixed(2)+'x';try{localStorage.setItem('inkZoom',v)}catch(e){}};
  let saved;try{saved=+localStorage.getItem('inkZoom')}catch(e){}
  zoom(saved>=1&&saved<=1.4?saved:1.15);range.oninput=()=>zoom(range.value);
  const drawer=INK.hudDrawer($,dock,tab),set=drawer.set;
  INK.hudKeys(tab,set,drawer.state);
  // Peek while drawing: menus duck when a stroke starts and come back when the finger lifts.
  INK.hudDucking(view,()=>pen,set,drawer.state);

  // Button emblems: crossed swords, wax check, heraldic shield.
    const ART=INK.hudArt();

  const acts=INK.hudActions({
    attack:()=>{tool='atk';render()},attackSelected:()=>tool==='atk',
    ready:()=>{if(tutOn){tutOn=false;setFlag('inkTut')}tx({t:'ready'})},
    defend:()=>{tool='def';render()},defendSelected:()=>tool==='def',
    play:()=>play(),share:cardShare,home:()=>{state='home';battle=null;strokes=[];allies={};render()}
  });
  render=INK.hudRender(render,$,()=>state,set,sheet,acts,ART,drawer);
})();
