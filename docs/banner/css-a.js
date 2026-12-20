/* Options panel styles, part 1: layout, tabs, buttons, chips. */
window.BN.css=`#opts{width:min(92vw,360px);box-sizing:border-box}
#opts .tabs{display:flex;gap:4px;border-bottom:2px solid currentColor;padding-bottom:8px}
#opts .tabs button{flex:1;border:0;background:transparent;color:inherit;font-weight:900;padding:6px 2px;border-radius:9px;opacity:.75}
#opts .tabs button[aria-selected=true]{background:#ffd23f;color:#16224a;opacity:1}
#opts .pane{display:flex;flex-direction:column;gap:12px}#opts .pane[hidden]{display:none}
#opts .cta{background:#ffd23f;color:#16224a;border:3px solid #16224a;border-radius:14px;padding:12px;font:900 20px Nunito,sans-serif;cursor:pointer}
#opts .cta:disabled{opacity:.55}
#opts .links{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
#opts h4{margin:0;font:900 11px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.08em;opacity:.8}
#opts small{display:block;opacity:.85}
#opts .who{display:flex;align-items:center;gap:10px}#opts .who canvas{width:40px;height:44px}#opts .who b{font:900 16px Nunito,sans-serif;display:block}
`;
