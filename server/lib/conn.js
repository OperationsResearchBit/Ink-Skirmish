/* One WebSocket connection: rate limit, route each message type, clean up on close. */
const G=require('./state'),hello=require('./hello'),{recover}=require('./recover'),shopOp=require('./shopop'),joinQuick=require('./quick'),limits=require('./limits');
const {roster,joinRoom,swap,begin}=require('./room5'),{order,ready}=require('./orders');
function onClose(p){
  const r=p.room;if(!r)return;
  if(r.phase==='lobby'){
    r.seats[r.seats.indexOf(p)]=null;p.room=null;
    if(r.code){
      const next=r.seats.find(Boolean);
      if(!next)return G.rooms.delete(r.code);
      if(r.host===p)r.host=next;
      return roster(r);
    }
    if(!r.seats.some(Boolean)){clearInterval(r.timer);if(G.open===r)G.open=null;if(G.ranked===r)G.ranked=null}
    else require('./net').all(r,{t:'lobby',secs:r.secs,humans:r.seats.filter(Boolean).length});
  }else if(r.phase==='plan')ready(p); // don't make others wait
}
module.exports=function conn(ws,req){
  ws.on('error',()=>{});
  limits.note(req);
  const addr=limits.addressOf(req),slot=limits.shared.enter(addr);
  if(!slot.release){ // accept, then close with a code the browser can read
    ws.close(slot.code,slot.why);setTimeout(()=>ws.terminate(),2000).unref();return;
  }
  ws.on('close',slot.release);
  const p={ws,addr};let budget=40;
  const refill=setInterval(()=>budget=40,1000);
  ws.on('message',raw=>{
    if(--budget<0)return;
    let m;try{m=JSON.parse(raw)}catch{return}
    if(!m||(m.k!==undefined&&typeof m.k!=='string'))return; // k is used as a property name
    if(m.t==='hello'&&!p.token)hello(p,m);
    else if(m.t==='recover')recover(p,m); // allowed without a wallet, so a refused new one can still restore
    else if(!p.token)return;
    else if(m.t==='buy'||m.t==='equip')shopOp(p,m);
    else if(m.t==='join')m.code===undefined?joinQuick(p,m.mode==='pvp'):joinRoom(p,m.code);
    else if(m.t==='swap')swap(p);
    else if(m.t==='begin')begin(p);
    else if(m.t==='order')order(p,m);
    else if(m.t==='cmd')p.cmd=['guard','rally','splash'].includes(m.c)?m.c:null;
    else if(m.t==='synergy'){const w=G.wallets[p.token];if(w&&require('./dots').choose(w,m.id)){G.save([p.token]);require('./net').send(p,{t:'wallet',dots:w.dots})}}
    else if(m.t==='affinity'){const w=G.wallets[p.token];if(require('./strategy/affinity').pick(w,m.id)){G.save([p.token]);require('./net').send(p,{t:'wallet',dots:w.dots})}}
    else if(m.t==='doctrine'){const w=G.wallets[p.token];if(require('./dots').equip(w,m.k,m.id)){G.save([p.token]);require('./net').send(p,{t:'wallet',dots:w.dots})}}
    else if(m.t==='ask'){const w=G.wallets[p.token];if(require('./strategy/traits').ask(w,m.k,m.on)){G.save([p.token]);require('./net').send(p,{t:'wallet',dots:w.dots})}}
    else if(m.t==='standings')require('./standings')(p,m);
    else if(m.t==='ready')ready(p);
  });
  ws.on('close',()=>{clearInterval(refill);p.ws=null;onClose(p)});
};
