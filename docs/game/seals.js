/* System: UI. Wax seal look for Attack, Ready and Defend in the bottom HUD row (EAS-019). Looks only. */
(()=>{
const s=document.createElement('style'),b='#hrow button.seal.seal.seal',on=b+'[aria-pressed=true]';
s.textContent=`${b}{height:60px;padding:0;gap:0;border:0;border-radius:14px;background:none;box-shadow:none;transform:none;color:#2b1a10;font:700 12px/14px Georgia,serif;touch-action:manipulation}
${b} svg{width:46px;height:46px;filter:drop-shadow(0 3px 0 rgba(43,26,16,.35));transition:transform .12s,filter .12s}
${b} span{border-bottom:2px solid transparent;line-height:12px}
${b}::after{display:none}
${b}:active svg{transform:translateY(3px) scale(.95);filter:none}
${on} svg{transform:translateY(-4px) scale(1.04);filter:drop-shadow(0 0 2px #7a5a12) drop-shadow(0 0 3px #d4af37) drop-shadow(0 5px 0 rgba(43,26,16,.3))}
#hrow:has(.seal){margin:23px auto 0;padding:5px 4px 2px;border:3px solid #4a2c17;border-radius:12px;background:#7a4e2b;box-shadow:inset 0 3px 8px rgba(0,0,0,.45)}#hdock.open #hrow:has(.seal){margin-top:8px;padding-top:5px}
${b}{color:#fdf6e6}${on} span{border-color:#fdf6e6}${b}:disabled{color:#e0d2bd}
${b}:focus-visible{outline:3px solid #fdf6e6;outline-offset:2px}
@media(orientation:landscape) and (max-height:420px){${b}{height:50px}${b} svg{width:36px;height:36px}}
@media(prefers-reduced-motion:reduce){${b} svg{transition:none}${b}:active svg{transform:none;filter:brightness(.75)}}`;
document.head.append(s);
})();
