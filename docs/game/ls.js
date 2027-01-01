/* System: presentation. Landscape battle rail layout. */
const LANDSCAPE_CSS=`@media(orientation:landscape){
#htop,#hdock{top:0;bottom:0;box-sizing:border-box;width:calc(clamp(96px,13vw,210px) + max(env(safe-area-inset-left),env(safe-area-inset-right)));overflow:hidden auto}
#htop{right:auto;border:0;border-right:3px solid #b08935;padding:52px 6px 8px max(6px,env(safe-area-inset-left));font-size:clamp(12px,1.9vh,17px)}
#hdock{left:auto;border-radius:0;border:0;border-left:3px solid #b08935;padding:8px max(8px,env(safe-area-inset-right)) 8px 8px;display:none}
html.battle #hdock{display:flex;flex-direction:column;justify-content:center}
#hdock #htab{display:none}
#hrow,#hdock.open #hrow{flex-direction:column;padding:0;margin:0;width:100%;box-sizing:border-box;gap:10px;flex:none}
#hrow button,#hrow button.side{flex:none;width:100%}
#hdock.open{width:min(330px,60vw);justify-content:flex-start}
#hmore{flex:none}
html.battle #muster-layer{top:0!important;bottom:0!important;left:calc(clamp(96px,13vw,210px) + max(env(safe-area-inset-left),env(safe-area-inset-right)));right:calc(clamp(96px,13vw,210px) + max(env(safe-area-inset-left),env(safe-area-inset-right)))}
html.battle #muster-card{width:min(520px,calc(100% - 12px))}}
#fsbtn{position:fixed;z-index:8;top:calc(6px + env(safe-area-inset-top));left:calc(6px + env(safe-area-inset-left));width:40px;height:40px;border:2px solid #b08935;border-radius:10px;background:#f4e8cb;color:#2b1a10;font-size:20px}
@media(orientation:portrait){#fsbtn{left:auto;right:6px}}`;
