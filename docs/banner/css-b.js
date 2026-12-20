/* Options panel styles, part 2: progress bars and award rows. */
window.BN.css+=`#opts .chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
#opts .chip{width:50px;padding:3px 2px;border:2px solid currentColor;border-radius:10px;background:transparent;color:inherit;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 10px/1.1 Nunito,sans-serif;cursor:pointer}
#opts .chip canvas{width:40px;height:40px;border-radius:6px;display:block}
#opts .chip[aria-pressed=true]{outline:3px solid #ffd23f;outline-offset:1px}
#opts .chip.lock canvas{opacity:.4}#opts .chip:disabled{opacity:.6;cursor:default}
#opts .pb{height:10px;border:2px solid currentColor;border-radius:6px;overflow:hidden;margin:2px 0 0}#opts .pb.thin{height:6px;border-width:1.5px}
#opts .pb i{display:block;height:100%;background:#ffd23f}
#opts .ach{display:flex;flex-direction:column;gap:2px}#opts .ach.done{opacity:.55}
#opts .ah{display:flex;justify-content:space-between;gap:8px;font:900 13px Nunito,sans-serif}#opts .ah span{font-weight:700;font-size:11px;white-space:nowrap}
#opts .ash{display:flex;justify-content:space-between;font-size:11px}`;
