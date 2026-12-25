/* Fog of war and squad history (veterans and wounds). */
const crypto=require('crypto'),G=require('./state'),{SPOTS}=require('./config'),{mates,send}=require('./net'),{fix,pub}=require('./wallet'),{sideOf}=require('./rules');
const jit=n=>crypto.randomInt(2*n+1)-n;
// The enemy only gets noisy ink blots, never the drawn points. Redrawing the same order repeats the same noise.
function fog(r,p,k,o){
  const id=r.seats.indexOf(p),[,x,y]=SPOTS[o.i],side=o.pts?sideOf(k,o.i,o.pts):o.side;
  if(k==='atk'&&r.terrain?.some(t=>t.k==='forest'&&t.i===o.i))return mates(r,1-p.team,{t:'fog',id:id+k,blots:[]});
  const key=k+o.i+side+o.style,loud=o.style==='charge',quiet=o.style==='sneak';p.fog??={};
  if(!p.fog[key]){
    if(k==='def')p.fog[key]=[[x+(side-1)*55+jit(60),y-40+jit(35),.4]];
    else{const [cx,cy]=side===1?[(360+x)/2+40,(275+y)/2]:[x+(side-1)*170,y-40];
      p.fog[key]=[.2,.35,.5,.65,.8].map(u=>{const v=1-u,n=Math.round((10+40*u)*(loud?.4:1));return[v*v*360+2*u*v*cx+u*u*x+jit(n),v*v*275+2*u*v*cy+u*u*y+jit(n),loud?1.7:quiet?.35:1]})}
  }
  mates(r,1-p.team,{t:'fog',id:id+k,blots:p.fog[key]});
}
const squad=w=>w.squad??={atk:{r:0,hurt:false},def:{r:0,hurt:false}};
// Commander level comes from XP. Keep guard from level 1, Rally from 3, Ink Splash from 5.
const LEVEL={guard:1,rally:3,splash:5};
const ability=(cmd,xp)=>Object.hasOwn(LEVEL,cmd)&&1+Math.floor((xp||0)/100)>=LEVEL[cmd]?cmd:'guard';
// Where enemy attackers can be heard while marching: rough start and end only. Sneaking or forest cover is silent.
const heard=(r,team)=>r.seats.filter(s=>s.team!==team&&s.orders.atk).map(s=>s.orders.atk)
  .filter(o=>o.style!=='sneak'&&!r.terrain?.some(t=>t.k==='forest'&&t.i===o.i))
  .map(o=>{const [,x,y]=SPOTS[o.i];return{from:[360+jit(60),275+jit(20)],to:[x+jit(35),y-30+jit(25)]}});
// Rank 2+ and unhurt is a veteran.
function mark(seats){
  for(const p of seats)if(!p.bot&&G.wallets[p.token])for(const k in p.orders){
    const w=G.wallets[p.token],s=squad(w)[k];delete p.orders[k].cmd;
    if(k==='def')p.orders[k].cmd=ability(p.cmd,w.xp);p.orders[k].vet=s.r>=2&&!s.hurt;p.orders[k].hurt=s.hurt;
  }
}
// After the fight: success adds a rank, a beating removes one and wounds the squad for the next match.
function settle(seats,took){
  for(const p of seats)if(!p.bot&&G.wallets[p.token])for(const k in p.orders){
    const o=p.orders[k],s=squad(G.wallets[p.token])[k];
    const lost=k==='atk'?o.stop!==undefined:took[1-p.team][o.i],won=!lost&&(k==='atk'||o.did);
    if(lost){s.r=Math.max(0,s.r-1);s.hurt=true}
    else{if(won&&!s.hurt&&o.style!=='sneak')s.r=Math.min(3,s.r+(o.style==='charge'?2:1));s.hurt=false}
    if(o.zapped)s.hurt=true; // wounded by a glow line: heals like any other wound
  }
}
// Terrain appears once someone in the match has the rank for it, on a different spot each time.
function terrain(seats){
  const xp=Math.max(0,...seats.filter(s=>!s.bot).map(s=>G.wallets[s.token]?.xp||0)),first=crypto.randomInt(3);
  return [['hill',200],['forest',500]].filter(t=>xp>=t[1]).map(([k],n)=>({k,i:(first+n)%3}));
}
// Before battle: coins raise a dot squad one rank, or heal a wounded one. Opens with the army.
function upgrade(p,k){
  const w=G.wallets[p.token];if(!w||!['atk','def'].includes(k)||!(w.stats?.games>=3))return;
  fix(w);const s=squad(w)[k],cost=s.hurt?30:40;
  if(w.coins>=cost&&(s.hurt||s.r<3)){w.coins-=cost;if(s.hurt)s.hurt=false;else s.r++;G.save([p.token])}
  send(p,{t:'wallet',...pub(w)});
}
module.exports={heard,upgrade,terrain,fog,mark,settle,squad};
