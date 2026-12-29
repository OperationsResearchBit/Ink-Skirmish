const tx=m=>ws&&ws.readyState===1&&ws.send(JSON.stringify(m));
/* Retries are bounded (about 70 s, enough for a sleeping server to wake); after that the player retries by hand. */
const RETRY=[2,3,5,10,20,30],WHY={4001:'Too many connections from your network.',4002:'The server is full.'};
let tries=0,offline=false,retryTimer;
function connect(){
  ws=new WebSocket(SERVER||location.origin.replace(/^http/,'ws'));
  ws.onopen=()=>{tx({t:'hello',token});render()};
  ws.onclose=e=>{
    if(state!=='done')state='home';
    if(tries<RETRY.length){retryTimer=setTimeout(connect,RETRY[tries++]*1000);if(WHY[e.code])netNotice(WHY[e.code]+' Retrying...')}
    else{offline=true;netNotice((WHY[e.code]||'Could not reach the server.')+' Close other game tabs or wait a moment, then try again.',retry)}
    render();
  };
  ws.onmessage=e=>{
    const m=JSON.parse(e.data);
    if(m.t==='refused'){offline=true;netNotice('Too many new wallets were created recently. Try again later, or restore yours in Options > Account.',()=>{netNotice();offline=false;tx({t:'hello',token});render()})}
    else{if(m.t==='hello'){tries=0;offline=false;netNotice()}handle(m)}
    render();
  };
}
function retry(){clearTimeout(retryTimer);netNotice();tries=0;offline=false;connect();render()}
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
