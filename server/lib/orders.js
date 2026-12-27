/* Planning phase: the server alone turns drawn points into orders. Enemy orders are never sent to a client. */
const G=require('./state'),{mates}=require('./net'),{spotOf}=require('./rules'),resolve=require('./resolve'),war=require('./war');
function order(p,m){
  const r=p.room;
  if(!r||r.phase!=='plan'||p.ready||!['atk','def'].includes(m.k)||!Array.isArray(m.pts)||p.orders[m.k]?.locked)return; // a finished stroke cannot be changed
  const pts=m.pts.slice(0,200).filter(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite))
    .map(([x,y])=>[Math.round(Math.min(690,Math.max(30,x))),Math.round(Math.min(745,Math.max(245,y)))]);
  if(pts.length<2)return;
  p.orders[m.k]={i:spotOf(m.k,pts),pts,style:m.k==='atk'&&['charge','sneak','loop'].includes(m.style)?m.style:undefined,locked:m.done===true};
  war.fog(r,p,m.k,p.orders[m.k]);
  mates(r,p.team,{t:'stroke',name:p.name,k:m.k,skin:G.wallets[p.token]?.banner?.skin|0,pts},p);
}
function ready(p){
  const r=p.room;
  if(!r||r.phase!=='plan')return;
  p.ready=true;
  if(r.seats.every(s=>s.bot||s.ready))resolve(r);
}
module.exports={order,ready};
