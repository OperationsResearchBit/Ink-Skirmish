/* Recovery code: lets a player restore their coins and XP in a new browser.
   Recovery.mount(footerEl, {restore: code => ...});  Recovery.code = '...';  Recovery.error('message') */
(function (root) {
  const R = { code: '' };
  let dlg, shown, input, msg;
  R.mount = (parent, api) => {
    const b = document.createElement('button');
    b.textContent = 'Show recovery code'; b.style.cssText = 'border:2px solid currentColor;border-radius:12px;background:transparent;color:inherit;padding:10px;font-weight:900;cursor:pointer'; b.onclick = () => { shown.textContent = R.code || 'Connecting...'; msg.textContent = ''; dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); };
    parent.appendChild(b);
    dlg = document.createElement('dialog');
    dlg.style.cssText = 'max-width:380px;border:3px solid #16224a;border-radius:16px;background:#fffdf4;color:#16224a;font:600 14px Nunito,sans-serif';
    dlg.innerHTML = '<h3 style="margin:0 0 6px">Your recovery code</h3>' +
      '<p style="margin:0 0 8px">Keep this somewhere safe. Anyone with it can use your coins, XP and skins.</p>' +
      '<div style="display:flex;gap:8px;align-items:center"><code id="rc-code" style="flex:1;font-size:22px;letter-spacing:.06em;user-select:all"></code><button id="rc-copy">Copy</button></div>' +
      '<hr style="margin:14px 0"><h3 style="margin:0 0 6px">Restore a wallet</h3>' +
      '<p style="margin:0 0 8px">On a new browser, enter your code. This replaces the wallet in this browser.</p>' +
      '<div style="display:flex;gap:8px"><input id="rc-in" placeholder="XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;font:inherit;padding:6px"><button id="rc-go">Restore</button></div>' +
      '<p id="rc-msg" role="status" style="min-height:1.2em;margin:8px 0 0"></p><div style="text-align:right"><button id="rc-x">Close</button></div>';
    document.body.appendChild(dlg);
    shown = dlg.querySelector('#rc-code'); input = dlg.querySelector('#rc-in'); msg = dlg.querySelector('#rc-msg');
    dlg.querySelector('#rc-x').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
    dlg.querySelector('#rc-copy').onclick = () => {
      if (!R.code) return;
      const pick = () => { const r = document.createRange(); r.selectNodeContents(shown); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      const fail = () => { pick(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} msg.textContent = ok ? 'Copied.' : 'Code selected. Press Ctrl+C to copy.'; };
      navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(R.code).then(() => msg.textContent = 'Copied.', fail) : fail();
    };
    dlg.querySelector('#rc-go').onclick = () => { msg.textContent = 'Restoring...'; api.restore(input.value.trim().toUpperCase()); };
  };
  R.set = code => { R.code = code || ''; if (shown && dlg.open) shown.textContent = R.code; };
  R.restored = () => { if (msg) { msg.textContent = 'Wallet restored.'; input.value = ''; } };
  R.error = text => { if (msg) msg.textContent = text; };
  root.Recovery = R;
})(window);
