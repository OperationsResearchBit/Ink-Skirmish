/* Affinity balance check, not part of run.js. Usage: node server/test/balance.js [matches per cell, default 40000]
   2v2 with random orders, sides swapped, four terrain layouts. Prints side A's win rate (draws count half) per layout.
   Investigate anything near 52. Not covered: 5v5, wounded dots (so Rally never fires), the value of extra sight. */
const L='../lib/',N=+process.argv[2]||40000,A=require(L+'strategy/affinity'),link=require(L+'link'),{capture}=require(L+'rules'),{boost,temper}=require(L+'strategy/effects');
let S;const rand=()=>(S=(S*48271)%2147483647)/2147483647,SP=[[170,350],[360,500],[550,350]],HQ=[360,690];
const side=x=>x+(rand()*3|0)*60-60;
function orders(){const out=[];for(let team=0;team<2;team++)for(let n=0;n<2;n++){
 let i=rand()*3|0,[x,y]=SP[i],pts;const mate=out.find(s=>s.team===team);
 if(mate&&rand()<.5){i=mate.orders.atk.i;[x,y]=SP[i];const p=mate.orders.atk.pts[0],u=.3+rand()*.4;pts=[[HQ[0]+(p[0]-HQ[0])*u+rand()*60,HQ[1]+(p[1]-HQ[1])*u],[side(x),y+20]]}
 else pts=[[(360+x)/2+rand()*80-40,(690+y)/2],[side(x),y+20]];
 const j=rand()*3|0,d=[side(SP[j][0]),SP[j][1]+40];
 out.push({team,n,token:team+'-'+n,orders:{atk:{i,pts,style:rand()<.3?'charge':undefined},def:{i:j,pts:[d,d]}}})}return out}
const dot=o=>{const d={xp:o.vet?900:0,origin:{leadership:48,aggression:65,independence:35,support:42},drift:{leadership:0,aggression:o.vet?5:0,independence:0,support:0}};const dots={atk:d,affinity:o.aff};if(o.syn){dots.synergies={[o.syn]:{n:3}};dots.active=o.syn}return{dots}};
const MAPS=[[],[{k:'forest',i:0},{k:'hill',i:1}],[{k:'forest',i:1},{k:'hill',i:2}],[{k:'forest',i:2},{k:'hill',i:0}]];
function run(a,b,map,N){S=11;let p=0;for(let m=0;m<N;m++){const seats=orders(),T=m%2,w={};for(const s of seats)w[s.token]=dot((s.team===T?a:b)[s.n]);
 A.prepare(seats,w,map);link.pairs(seats);boost(seats,w,rand);temper(seats,w);A.apply(seats,rand);
 const h=map.find(t=>t.k==='hill');const {score}=capture(seats,rand,h?h.i:-1);p+=score[T]>score[1-T]?1:score[T]===score[1-T]?.5:0}return 100*p/N}
const two=o=>[o,o],f={aff:'forest'},h={aff:'hill'},r={aff:'road'},C={};
for(const [n,a] of [['forest',f],['mountain',h],['road',r]]){C[n+' vs none']=[two(a),two({})];C['veteran '+n+' vs fresh '+n]=[two({...a,vet:true}),two(a)]}
C['forest+mountain vs none']=[[f,h],two({})];C['forest+road vs none']=[[f,r],two({})];C['mountain+road vs none']=[[h,r],two({})];
C['veteran (no history) vs fresh']=[two({vet:true}),two({})];
for(const s of ['breakthrough','rally','anvil']){C[s+' history vs fresh']=[two({vet:true,syn:s}),two({})];C[s+' history+road vs fresh+road']=[two({vet:true,syn:s,aff:'road'}),two(r)]}
for(const [n,[a,b]] of Object.entries(C)){const v=MAPS.map(m=>run(a,b,m,N));console.log(n+' | '+v.map(x=>x.toFixed(1)).join(' '))}
