/* UI: stroke notes (quiet ones are only announced) and the short-stroke ripple. */
(function (global) {
  const css = document.createElement('style');
  css.textContent = `@keyframes inkShortRipple{from{transform:translate(-50%,-50%) scale(.4);opacity:.85}to{transform:translate(-50%,-50%) scale(2.2);opacity:0}}
@keyframes inkToastNudge{0%{opacity:0;transform:translate(-50%,6px)}25%{opacity:1;transform:translate(-50%,-2px)}100%{opacity:1;transform:translate(-50%,0)}}
.ink-quiet{position:fixed;clip-path:inset(50%)}
.ink-short-ripple{position:fixed;width:18px;height:18px;border-radius:50%;border:2px solid;pointer-events:none;z-index:980;animation:inkShortRipple 260ms ease-out forwards}
.ink-codex-toast{position:fixed;left:50%;bottom:calc(136px + var(--strip,0px) + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:985;width:max-content;max-width:90vw;text-align:center;background:linear-gradient(180deg,#fffdf7,#f5ebd6);color:#2b1e14;border:2px solid #d4af37;border-radius:999px;padding:7px 14px;font:700 14px Georgia,serif;box-shadow:0 6px 16px rgba(36,23,14,.35);pointer-events:none;animation:inkToastNudge 200ms cubic-bezier(.22,1,.36,1)}
@media(prefers-reduced-motion:reduce){.ink-codex-toast{animation:none}.ink-short-ripple{display:none}}`;
  document.head.appendChild(css);
  let toast, timer;
  function note(text, quiet) {
    if (toast) toast.remove();
    clearTimeout(timer);
    toast = document.createElement('div');
    toast.className = quiet ? 'ink-quiet' : 'ink-codex-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = text;
    document.body.appendChild(toast);
    timer = setTimeout(() => toast.remove(), 1800);
  }
  function ripple(x, y, color) {
    const dot = document.createElement('span');
    dot.className = 'ink-short-ripple';
    dot.style.cssText = `left:${x}px;top:${y}px;border-color:${color}`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 280);
  }
  global.InkStrokeFeedback = { note, ripple };
})(window);
