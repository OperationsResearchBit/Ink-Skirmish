/* Connection and new-wallet limits, per client address and in total. Counts live in memory only; addresses are never logged.
   On Render only CF-Connecting-IP is read (set by the Cloudflare edge). X-Forwarded-For keeps whatever the client sent, so it is ignored.
   With no usable address the per-address limit is skipped, so players behind the proxy never share one allowance. */
const net=require('net');
const MAX={connAddr:40,connAll:1000,walletAddr:40,walletAll:600},HOUR=36e5;
function addressOf(req,onRender=!!process.env.RENDER){
  if(!onRender)return req.socket.remoteAddress||null;
  const h=req.headers['cf-connecting-ip'];
  return typeof h==='string'&&net.isIP(h)?h:null;
}
function create(now=Date.now){
  const open=new Map(),made=new Map();let total=0,all=[];
  const fresh=list=>list.filter(t=>now()-t<HOUR);
  return{
    enter(a){
      if(total>=MAX.connAll)return{code:4002,why:'server full'};
      if(a&&(open.get(a)||0)>=MAX.connAddr)return{code:4001,why:'address full'};
      total++;if(a)open.set(a,(open.get(a)||0)+1);
      let done=false;
      return{release(){
        if(done)return;done=true;total--;
        if(!a)return;const n=open.get(a)-1;n?open.set(a,n):open.delete(a);
      }};
    },
    newWallet(a){ // true if one more may be created, and counts it
      all=fresh(all);const mine=a?fresh(made.get(a)||[]):[];
      if(all.length>=MAX.walletAll||mine.length>=MAX.walletAddr)return false;
      all.push(now());if(a){mine.push(now());made.set(a,mine)}
      return true;
    },
    prune(){for(const [a,l] of made)if(!fresh(l).length)made.delete(a)},
  };
}
const shared=create();setInterval(shared.prune,HOUR).unref();
let seen=new Set();
function note(req){ // on Render, log once which headers arrive (no values), to confirm the setup
  if(!process.env.RENDER)return;
  const xff=req.headers['x-forwarded-for'],ok=!!addressOf(req);
  if(seen.has(ok))return;seen.add(ok);
  console.log(`Limits: cf-connecting-ip ${ok?'usable':'missing or invalid, per-address limits skipped'}; x-forwarded-for entries: ${xff?xff.split(',').length:0}`);
}
module.exports={MAX,HOUR,addressOf,create,shared,note};
