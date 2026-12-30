/* System: UI. Campaign menu buttons match; the battle dialog fits short landscape phones. */
(()=>{
  const s=document.createElement('style');
  s.textContent='.cm-btn{min-height:44px;margin:4px 0;padding:0 14px;background:#fffdf7;color:#2b2b2b;border:2px solid #2b2b2b;border-radius:12px;font:700 14px Nunito,sans-serif}'
    +'@media(max-height:340px){.camp-play{padding:6px}.camp-play p{margin:0 0 4px;line-height:1.2}}'; // fits 568x320
  document.head.append(s);
})();
