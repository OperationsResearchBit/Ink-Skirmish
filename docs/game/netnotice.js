/* System: UI. The connection notice banner, with an optional "Try again" button. */
function netNotice(text,again){
  let n=document.getElementById('netnote');
  if(!text)return n&&n.remove();
  if(!n){n=document.createElement('div');n.id='netnote';n.setAttribute('role','alert');
    n.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;max-width:420px;margin:auto;padding:12px;border:3px solid #16224a;border-radius:16px;background:#fffdf4;color:#16224a;font:900 14px Nunito,sans-serif;text-align:center';
    document.body.appendChild(n)}
  n.textContent=text;
  if(again){const b=document.createElement('button');b.textContent='Try again';b.onclick=again;
    b.style.cssText='display:block;margin:8px auto 0;padding:8px 18px;border:2px solid #16224a;border-radius:12px;background:transparent;color:inherit;font:inherit;cursor:pointer';n.appendChild(b)}
}
