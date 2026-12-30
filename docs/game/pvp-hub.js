/* System: UI. Player vs hub: your standing, the public ladder and the ranked queue button. The server does the maths. */
let hub=null,hubTab='top',hubData=null;
function pvpHub(){
  hub=document.createElement('dialog');hub.id='pvphub';hub.setAttribute('aria-label','Player vs ladder');
  hub.style.cssText=INK_CARD+'width:min(92vw,420px);max-height:86svh;padding:12px;font:14px Nunito,sans-serif';
  hub.onclose=()=>{hub.remove();hub=null};
  document.body.append(hub);hubData=null;hubShow('top');hub.showModal();
}
function hubShow(tab,page=0){hubTab=tab;if(tab!=='how')tx({t:'standings',sort:tab,page});hubDraw()}
(()=>{
  const base=handle;
  handle=m=>{if(m.t!=='standings')return base(m);hubData=m;if(hub)hubDraw()};
})();
