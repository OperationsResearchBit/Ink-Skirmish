/* Sending: to one player, to a whole room, or to one team. */
const send=(p,m)=>p.ws&&p.ws.readyState===1&&p.ws.send(JSON.stringify(m));
const all=(r,m)=>r.seats.forEach(s=>s&&send(s,m));
const mates=(r,team,m,not)=>r.seats.forEach(s=>s&&s!==not&&s.team===team&&send(s,m));
module.exports={send,all,mates};
