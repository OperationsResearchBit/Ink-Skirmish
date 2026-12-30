/* System: Gameplay. Client connection: send, reconnect with bounded retries, receive. */
const tx=m=>ws&&ws.readyState===1&&ws.send(JSON.stringify(m));
/* Retries are bounded (about 70 s, enough for a sleeping server to wake); after that the player retries by hand. */
const RETRY=[2,3,5,10,20,30],WHY={4001:'Too many connections from your network.',4002:'The server is full.'};
let tries=0,offline=false,retryTimer;
function connect(){
  ws=new WebSocket(SERVER||location.origin.replace(/^http/,'ws'));
  ws.onopen=()=>{tx({t:'hello',token});render()};
  ws.onclose=e=>{
    Banner.offline();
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
