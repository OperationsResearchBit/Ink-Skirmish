let code=(new URLSearchParams(location.search).get('room')||'').toUpperCase(),room=null;
if(!/^[A-Z0-9]{5,8}$/.test(code))code=Math.random().toString(36).slice(2,7).toUpperCase().padEnd(5,'X');
const url=new URL(location.href);url.searchParams.set('room',code);history.replaceState(null,'',url);
const Mode={kb:'Join room',extraBtn:'<button id="invite">Copy invite link</button>\n',links:'<a href="../" style="color:inherit">Quick play</a>',
  kbOff:()=>state!=='home'&&state!=='done',join:()=>({code}),icon:c=>lobbyIcon(c),lobby:()=>lobbyHtml(),lobbyTap:p=>lobbyTap(p),
  count:()=>room?room.seats.filter(Boolean).length:humans,
  msg:m=>{if(m.t==='room'){state='lobby';room=m;return true}if(m.t==='full'){log=['full'];state='home';return true}return false},
  init:()=>{$('invite').onclick=()=>navigator.clipboard.writeText(location.href).then(()=>$('invite').textContent='Link copied',()=>prompt('Copy this link',location.href))}};
