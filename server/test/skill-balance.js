/* System: Strategy. Skill-based balance check, not part of run.js. Usage: node server/test/skill-balance.js [size] [rounds]
   Players are not random: each seat repeatedly picks its best order (and ability, if free to choose) against a sample
   of how the other team has really been playing. Reports side A's win rate (draws count half); 50 is even.
   Not covered: drawn paths, styles, clean strokes, linking, terrain. */
const L='../lib/',{capture}=require(L+'rules'),request=require(L+'strategy/request');
let S=7;const rand=()=>(S=(S*48271)%2147483647)/2147483647,pick=a=>a[rand()*a.length|0];
const ORDERS=[];for(let a=0;a<9;a++)for(let d=0;d<9;d++)ORDERS.push([a,d]);
const seat=(team,[a,d],cmd)=>({team,token:'t'+team,cmd,orders:{atk:{i:a/3|0,side:a%3},def:{i:d/3|0,side:d%3}}});
const vet={xp:400,dots:{atk:{xp:300,ask:true},def:{xp:300,ask:true}}};
function score(A,B,askA,askB){
  const seats=[...A.map(x=>seat(0,x.o,x.c)),...B.map(x=>seat(1,x.o,x.c))],ask=[askA,askB];
  for(const s of seats){
    let cmd=s.cmd;
    if(ask[s.team]){
      const hit=k=>seats.some(e=>e.team!==s.team&&e.orders.atk.i===s.orders[k].i),near=['def','atk'].find(hit);
      cmd=request(s,seats,{['t'+s.team]:vet},near&&{near})?.cmd||cmd; // the shipped request rule
    }
    s.orders.def.cmd=cmd;
  }
  const [a,b]=capture(seats,rand).score;return a>b?1:a===b?.5:0;
}
function play(a,b,size,rounds){
  S=7;const cfg=[a,b],fresh=t=>Array.from({length:size},()=>({o:pick(ORDERS),c:pick(cfg[t].cmds)}));
  const hist=[[fresh(0)],[fresh(1)]];
  const value=(team,mine,theirs)=>theirs.reduce((n,x)=>{const v=team?score(x,mine,a.ask,b.ask):score(mine,x,a.ask,b.ask);return n+(team?1-v:v)},0);
  for(let r=0;r<rounds;r++)for(let t=0;t<2;t++){
    const foes=Array.from({length:30},()=>pick(hist[1-t])),mine=pick(hist[t]).map(x=>({...x})),n=rand()*size|0; // one player rethinks
    let best=-1,keep;
    for(const o of ORDERS)for(const c of cfg[t].cmds){mine[n]={o,c};const v=value(t,mine,foes)+rand()*.01;if(v>best){best=v;keep={o,c}}}
    mine[n]=keep;hist[t].push(mine);if(hist[t].length>60)hist[t].shift();
  }
  let p=0;const N=20000;for(let m=0;m<N;m++)p+=score(pick(hist[0]),pick(hist[1]),a.ask,b.ask);
  const used={};for(const h of hist[0])for(const x of h)used[x.c]=(used[x.c]||0)+1;
  const all=Object.values(used).reduce((n,x)=>n+x,0);
  return {win:(100*p/N).toFixed(1),mix:Object.entries(used).map(([k,v])=>k+' '+Math.round(100*v/all)+'%').join(', ')};
}
const size=+process.argv[2]||2,rounds=+process.argv[3]||300,any=['guard','rally','splash'];
for(const [name,a,b] of [
  ['guard vs guard (check)',{cmds:['guard']},{cmds:['guard']}],
  ['rally vs guard',{cmds:['rally']},{cmds:['guard']}],
  ['splash vs guard',{cmds:['splash']},{cmds:['guard']}],
  ['splash vs rally',{cmds:['splash']},{cmds:['rally']}],
  ['free pick vs free pick',{cmds:any},{cmds:any}],
  ['requests vs free pick',{cmds:any,ask:true},{cmds:any}]]){
  const r=play(a,b,size,rounds);console.log(`${size}v${size} ${name}: ${r.win} | A used ${r.mix}`);
}
