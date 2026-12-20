/* Recovery dialog: builds the markup and finds its parts. Shared on window.RCV. */
window.RCV={R:{code:''},dlg:null,shown:null,input:null,msg:null,
build(){
  const o=window.RCV,d=o.dlg=document.createElement('dialog');
  d.style.cssText='max-width:380px;border:3px solid #16224a;border-radius:16px;background:#fffdf4;color:#16224a;font:600 14px Nunito,sans-serif';
  d.innerHTML='<h3 style="margin:0 0 6px">Your recovery code</h3>'+
    '<p style="margin:0 0 8px">Keep this somewhere safe. Anyone with it can use your coins, XP and skins.</p>'+
    '<div style="display:flex;gap:8px;align-items:center"><code id="rc-code" style="flex:1;font-size:22px;letter-spacing:.06em;user-select:all"></code><button id="rc-copy">Copy</button></div>'+
    '<hr style="margin:14px 0"><h3 style="margin:0 0 6px">Restore a wallet</h3>'+
    '<p style="margin:0 0 8px">On a new browser, enter your code. This replaces the wallet in this browser.</p>'+
    '<div style="display:flex;gap:8px"><input id="rc-in" placeholder="XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;font:inherit;padding:6px"><button id="rc-go">Restore</button></div>'+
    '<p id="rc-msg" role="status" style="min-height:1.2em;margin:8px 0 0"></p><div style="text-align:right"><button id="rc-x">Close</button></div>';
  document.body.appendChild(d);
  o.shown=d.querySelector('#rc-code');o.input=d.querySelector('#rc-in');o.msg=d.querySelector('#rc-msg');
}};
