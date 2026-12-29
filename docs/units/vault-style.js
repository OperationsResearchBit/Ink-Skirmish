/* Codex Vault presentation. */
const VAULT_CSS=`#vault{width:min(96vw,460px);max-height:82vh;margin:auto auto 0;padding:10px;background:#fdfaf2;color:#2b1e14;border:3px solid #2b1e14;border-radius:18px 18px 0 0;font-family:Georgia,serif}
#vault::backdrop{background:rgba(28,19,12,.6)}#vault button{font:700 11px Georgia,serif;color:#2b1e14;background:#efe6d2;border:1px solid #8c7355;border-radius:10px;padding:5px 9px}
#vault button[aria-pressed=true]{background:#2b1e14;color:#fdfaf2}#vault button:disabled{opacity:.45}
#vault .top{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:-10px;background:#fdfaf2;padding:8px 0;z-index:1}
#vault .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#vault .card{text-align:center;border:1.5px solid #5c4632;border-radius:10px;padding:6px 3px;background:#f6efe0;font-size:12px}
#vault-open{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;font:700 14px Georgia,serif;background:#fdfaf2;color:#2b1e14;border:2px solid #2b1e14;border-radius:18px;padding:8px 16px}
#vault-tray{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:auto;z-index:6;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));background:#efe5cf;color:#2b1e14;border:2px solid #2b1e14;border-radius:16px 16px 0 0;font-family:Georgia,serif}
#vault-tray{transition:transform 260ms cubic-bezier(.22,1,.36,1),visibility 260ms}#vault-tray[hidden]{transform:translateY(105%);visibility:hidden}
@media(prefers-reduced-motion:reduce){#vault-tray{transition:none}}#vault-tray .top{display:flex;justify-content:space-between;margin-bottom:6px}#vault-tray .strip{display:flex;gap:8px;overflow-x:auto}
#vault-tray .card{flex:0 0 108px;text-align:center;border:1.5px solid #5c4632;border-radius:10px;padding:6px 3px;background:#f6efe0;font-size:12px}
#vault-tray button{font:700 11px Georgia,serif;color:#2b1e14;background:#fdfaf2;border:1px solid #8c7355;border-radius:10px;padding:5px 9px}
#vault-tray button[aria-pressed=true]{background:#2b1e14;color:#fdfaf2}`;
