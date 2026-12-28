/* Wallet helpers: new painter names, awarding achievements, filling defaults, the public view sent to clients. */
const crypto=require('crypto'),{CAT,CH}=require('./shop'),{fixDots}=require('./dots');
const PAINTERS=['Monet','Frida','Picasso','Dali','Klimt','Manet','Goya','Turner','Vermeer','Hokusai','Matisse','Cezanne','Warhol','Rothko','Seurat','Munch','Degas','Mondrian','Basquiat','Kandinsky'];
const newNick=()=>PAINTERS[crypto.randomInt(PAINTERS.length)]+crypto.randomInt(10,100);
function award(w){
  const got=[];
  for(const c of CH){
    const have=c.stat==='xp'?w.xp:w.stats[c.stat];
    if(!w.ach[c.id]&&have>=c.goal){w.ach[c.id]=1;w.coins+=c.coins;got.push({n:c.n,coins:c.coins})}
  }
  return got;
}
const fix=w=>{w.nick??=newNick();w.stats??={games:0,wins:0,buys:0};w.ach??={};w.owned??={color:[0],pattern:[0,1],emblem:[0]};w.banner??={color:0,pattern:1,emblem:0};w.owned.skin??=[0];w.owned.cast??=[0];w.banner.skin??=0;fixDots(w);return w};
const pub=w=>({coins:w.coins,xp:w.xp,owned:w.owned,banner:w.banner,shop:CAT,nick:w.nick,stats:w.stats,ach:w.ach,cheevos:CH,squad:w.squad,dots:w.dots,rank:require('./ladder').view(w)});
module.exports={award,fix,pub};
