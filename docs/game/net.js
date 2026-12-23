const tx=m=>ws&&ws.readyState===1&&ws.send(JSON.stringify(m));
function connect(){
  ws=new WebSocket(SERVER||location.origin.replace(/^http/,'ws'));
  ws.onopen=()=>{tx({t:'hello',token});render()};
  ws.onclose=()=>{if(state!=='done')state='home';render();setTimeout(connect,2000)};
  ws.onmessage=e=>{handle(JSON.parse(e.data));render()};
}
