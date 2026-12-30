/* System: UI. Banner data: palettes, option lists and the saved choice. Shared state lives on window.BN. */
window.BN=(function(){
const PAL=[
{n:'Indigo',c:'#2a3f8f',t:'#ffd23f',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Coral',c:'#e8554a',t:'#fffdf4',i:'#fffdf4',p:'rgba(255,255,255,.16)'},
{n:'Meadow',c:'#2f8f5b',t:'#ffe9a8',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Plum',c:'#6a3d9a',t:'#ffb3d9',i:'#fffdf4',p:'rgba(255,255,255,.14)'},
{n:'Sun',c:'#ffd23f',t:'#16224a',i:'#16224a',p:'rgba(0,0,0,.09)'},
{n:'Slate',c:'#3b4252',t:'#8fd0f5',i:'#eef2ff',p:'rgba(255,255,255,.12)'}];
const PATS=['None','Stripes','Dots','Waves','Checks'],EMBS=['Drop','Star','Crown','Bolt','Leaf'];
const SKN=['Ink','Crayon','Pencil','Powder'];
const B={W:800,H:1070,X:40,Y:100,PAL,PATS,EMBS,SKN,LIST:{color:PAL.map(x=>x.n),pattern:PATS,emblem:EMBS,skin:SKN},
  cfg:{color:0,pattern:1,emblem:0,skin:0},layer:null,stale:true,
  wal:{coins:0,xp:0,owned:null,shop:null,nick:'',stats:null,ach:{},cheevos:null},sendFn:null,onch:null,draw:()=>{}};
try{const s=JSON.parse(localStorage.getItem('ink-banner'));if(s&&PAL[s.color]&&PATS[s.pattern]&&EMBS[s.emblem])B.cfg={color:s.color|0,pattern:s.pattern|0,emblem:s.emblem|0,skin:SKN[s.skin]?s.skin:0}}catch(e){}
/* Prices and ownership: the one place that reads wallet.shop and wallet.owned. */
B.price=function(k,i){
  const s=B.wal.shop,p=s&&s[k]&&s[k][i];
  return Array.isArray(p)&&p.length>1&&Number.isFinite(p[0])&&Number.isFinite(p[1])?p:null;
};
B.owns=(k,i)=>((B.wal.owned&&B.wal.owned[k])||[0]).includes(i);
B.priceLabel=p=>!p?'Unavailable':B.wal.xp<p[1]?'🔒 '+p[1]+' XP':p[0]>0?p[0]+' coins':'Unlock';
B.live=false;
B.offline=()=>{B.live=false;B.draw()};
return B})();
