/* System: Gameplay. Public ladder standings. Sends only the allowlisted fields below, never a wallet or history. */
const G=require('./state'),{send}=require('./net'),{view}=require('./ladder');
const PAGE=50,PLACED=5;
const gain=l=>(l.hist||[]).reduce((n,h)=>n+h.to-h.from,0); // over the stored matches, at most 20
function board(wallets,token,sort,page){
  const by=sort==='rising'?['gain','r','games']:['r','games'];
  const all=Object.entries(wallets).filter(([,w])=>w.ladder?.games>=PLACED)
    .map(([id,w])=>({id,nick:String(w.nick||'Painter').slice(0,24),r:w.ladder.r,games:w.ladder.games,gain:gain(w.ladder)}))
    .sort((a,b)=>by.reduce((d,k)=>d||b[k]-a[k],0)||a.id.localeCompare(b.id));
  const row=(e,n)=>({pos:n+1,nick:e.nick,r:e.r,tier:view({ladder:{r:e.r,games:e.games,hist:[]}}).tier,games:e.games,gain:e.gain});
  const pages=Math.max(1,Math.ceil(all.length/PAGE)),at=Math.min(pages-1,Math.max(0,page|0));
  const mine=all.findIndex(e=>e.id===token),w=wallets[token];
  const you=mine>=0?row(all[mine],mine):w&&{pos:null,nick:String(w.nick||'Painter').slice(0,24),r:w.ladder?.r??1000,tier:view({ladder:{r:w.ladder?.r??1000,games:0,hist:[]}}).tier,games:w.ladder?.games||0,gain:gain(w.ladder||{})};
  return {t:'standings',sort:sort==='rising'?'rising':'top',page:at,pages,placement:PLACED,rows:all.slice(at*PAGE,at*PAGE+PAGE).map((e,n)=>row(e,at*PAGE+n)),you};
}
module.exports=(p,m)=>{
  if(Date.now()-p.listed<300)return; // sorting every wallet is not free
  p.listed=Date.now();send(p,board(G.wallets,p.token,m.sort,m.page));
};
module.exports.board=board;
