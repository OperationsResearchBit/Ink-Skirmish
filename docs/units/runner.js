/* Ink dot units in a codex notebook style: looks only, never strength. Replaces the painter runner.
   Each dot is an ink drop with a face, its symbol on a seal, and gear for its order.
   Each row: name, ink colour, glyph (drawn in a -8..8 box). */
const O=r=>`M${-r} 0a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const DOTS=[
['Ink',null,''],
['Solar','#e08a00',O(3)+'M0-8V-5M0 5V8M-8 0H-5M5 0H8M-6-6L-4-4M4 4L6 6M6-6L4-4M-4 4L-6 6'],
['Turbo','#66788a',O(5)+'M0 0L4-4M-8-3H-6M-8 3H-6'],
['Thorn','#2f8f2f','M-7 6Q0 2 7-7M-3 4L-6-1M0 1L5 3M2-2L-2-6'],
['Extreme','#7446c8','M-7-7L7 7M7-7L-7 7'+O(3)],
['Align','#27305f','M0-8V8M-8 0H8M-3-5L0-8L3-5M-3 5L0 8L3 5M-5-3L-8 0L-5 3M5-3L8 0L5 3'],
['Flower','#d9608a','M0-2Q-5-10 0-8Q5-10 0-2Q10-5 8 0Q10 5 2 0Q5 10 0 8Q-5 10 0 2Q-10 5-8 0Q-10-5-2 0'],
['Fire','#d9361e','M0-8Q8 0 5 5Q0 10-5 5Q-8 0-3-3Q-3 1 0 1Q3-2 0-8'],
['Ice','#1f9ec4','M0-8V8M-7-4L7 4M7-4L-7 4'],
['Terror','#8e2a6e','M-7-5L-2-2M7-5L2-2M-6 5L-3 2L0 5L3 2L6 5'],
['Summon','#b8860b','M0-8L7 4H-7ZM0 8L-7-4H7Z'],
['Mimic','#c4428c','M0-8L3-5L0-2L-3-5ZM0 2L3 5L0 8L-3 5ZM-5-3L-2 0L-5 3L-8 0ZM5-3L8 0L5 3L2 0Z'],
['Gear','#3f7f86',O(4)+'M0-8V-4M0 4V8M-8 0H-4M4 0H8M-6-6L-3-3M3 3L6 6M6-6L3-3M-3 3L-6 6'],
['Void','#4a4fb0',O(6)+O(2)],
['Poison','#4c9a12',O(5)+'M-2-1h.1M2-1h.1M-2 5V8M2 5V8'],
['Greed','#b83a2a','M-8 0Q0-8 8 0Q0 8-8 0'+O(2)],
['Wind','#2479c9','M-8-3H2Q8-3 5-7M-8 1H5Q10 2 6 6M-6 5H0'],
['Combo','#158f8a','M0 0Q-9-2-5-6T0 0Q2-9 6-5T0 0Q9 2 5 6T0 0Q-2 9-6 5T0 0'],
['Sniper','#6b7a2a',O(5)+'M0-8V-2M0 2V8M-8 0H-2M2 0H8'],
['Hex','#333333','M-6 6L2-2M-1-5Q6-8 7-7Q8-6 5 1ZM-8 2L-4-2'],
['Saw','#1e8a5a','M0-8L2-4L7-5L5-1L8 3L4 3L3 8L0 5L-4 7L-4 3L-8 1L-5-2L-6-6L-2-4Z'+O(2)],
['Alchemy','#a8379a','M-2-8H2M-1-8V-3Q-7 0-5 5Q0 10 5 5Q7 0 1-3V-8M-5 2H5'],
['Execution','#a87a14','M0-8V7M-7-5H7M-7-5L-9 2H-4ZM7-5L4 2H9ZM-4 7H4'],
['Switch','#8b43d1','M-7-3H6L2-7M7 3H-6L-2 7'],
['Predator','#8a5a33','M-7-5L-4 1L-1-5L1-5L4 1L7-5M-5 6L-2 2L0 6L2 2L5 6'],
['Decay','#9b30b0','M-6-6L0-8L6-6Q7 4 0 8Q-7 4-6-6M1-8L-2-1L2 1L-1 8'],
['Laser','#2b6f8f','M-8 6L8-6M-8 2L-2-2M2 6L8 2'+O(2)],
['Metal','#6f7785','M-7-2L-2-7L2-3L-3 2ZM7-2L2-7L-2-3L3 2ZM-4 3L-7 7M4 3L7 7'],
['Judgment','#2f66b8','M-7-4Q0-9 7-4Q6 7 0 7Q-6 7-7-4M-6-1H6M-3-5V4M3-5V4'],
['Mutation','#557a10','M-3-8Q9-3-2 0T3 8M3-8Q-9-3 2 0T-3 8'],
['Seal','#177fa8','M-5 0H5V7H-5ZM-3 0V-4Q0-10 4-5'],
['Bubble','#5b62d6',O(7)+'M-4-1Q-4-4-1-4M4 3h.1']];
/* First six are free; each later dot costs 20 more XP. */
UNITS.splice(0,UNITS.length,...DOTS.map(([n,c,g],i)=>({n,c,g,xp:Math.max(0,i-5)*20})));
/* The Army list names a look per unit, so give the new rows one without changing the rank ladder. */
Object.setPrototypeOf(TIERS,Object.assign(Object.create(Array.prototype),Object.fromEntries(DOTS.map((d,i)=>[i,{n:'Dot'}]).slice(4))));

/* The Army list has no per-unit look: the four levels apply to every dot. */
document.querySelector('[data-p=army]').addEventListener('click',()=>{
  document.querySelectorAll('#p-army div').forEach(d=>{for(const n of d.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replace(/ · .* look/,'')});
});

/* Upgrade levels: Sketch, Ink line, Ink wash, Masterpiece. Each is [line, outline width, colour strength]. */
const LEVEL=[['#8b7350',1.4,.28],['#2b1a10',2.1,.6],['#2b1a10',2.3,.82],['#2b1a10',2.5,.95]];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/* The body: one drop of ink with a curled tip. */
const DROP=[[-2,-44],[5,-49],[8,-45],[5,-43],[12,-37],[16,-27],[16,-16],[10,-8],[0,-6],[-10,-8],[-16,-16],[-16,-27],[-11,-37]];
/* Veteran signatures. Each fighter has its own pairing of a mark and a way of moving. */
const BIT={flame:'M0-6Q6 0 3 4Q0 7-3 4Q-6 0 0-6Z',shard:'M0-7L3 0L0 7L-3 0Z',spark:'M0-7L2-2L7 0L2 2L0 7L-2 2L-7 0L-2-2Z',leaf:'M-6 4Q-4-6 6-4Q4 6-6 4Z',drop:'M0-6Q5 1 4 3A4 4 0 1 1-4 3Q-5 1 0-6Z',ring:'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M-2 0a2 2 0 1 1 4 0a2 2 0 1 1-4 0',dot:'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',tri:'M0-6L6 5H-6Z',box:'M-4-4H4V4H-4Z',plus:'M-2-6H2V-2H6V2H2V6H-2V2H-6V-2H-2Z',dash:'M-7-1.5H7V1.5H-7Z',moon:'M3-6Q-8 0 3 6Q-3 0 3-6Z',fang:'M-5-5H5L0 7Z',bolt:'M2-7L-4 1H0L-2 7L5-2H1Z'};
const SIG={'Ink':'drop fall','Solar':'spark burst','Turbo':'dash trail','Thorn':'fang ring','Extreme':'bolt burst','Align':'ring orbit','Flower':'leaf orbit','Fire':'flame rise','Ice':'shard ring','Terror':'fang rise','Summon':'tri orbit','Mimic':'fang orbit','Gear':'box orbit','Void':'ring fall','Poison':'ring rise','Greed':'dot fall','Wind':'leaf trail','Combo':'moon orbit','Sniper':'plus ring','Hex':'box rise','Saw':'tri burst','Alchemy':'drop rise','Execution':'dash fall','Switch':'moon trail','Predator':'fang burst','Decay':'dot rise','Laser':'dash burst','Metal':'shard orbit','Judgment':'plus fall','Mutation':'drop orbit','Seal':'box ring','Mine':'spark ring','Yin-Yang':'dot orbit','Light':'spark rise','Blessing':'plus rise','Bubble':'ring ring','Doom':'bolt fall'};
function signature(name,c,seed){
  const [bit,move]=(SIG[name]||'spark rise').split(' '),t=calm?0:performance.now()/1000,p=new Path2D(BIT[bit]);
  ctx.save();
  // colour wash bleeding into the paper
  ctx.fillStyle=c;ctx.globalAlpha=.2;
  for(const [x,y,r] of [[-9,-30,20],[10,-20,21],[0,-40,17],[0,-10,18]]){ctx.beginPath();ctx.arc(x+jit(seed+r,4),y,r,0,7);ctx.fill()}
  ctx.globalAlpha=1;ctx.lineWidth=1;ctx.strokeStyle='#2b1a10';
  for(let i=0;i<7;i++){
    const u=(t*.6+i/7)%1,a=i*.898+t,side=i%2?1:-1;
    let x,y,turn=0,size=1.15;
    if(move==='rise'){x=side*(17+i*2)+Math.sin(u*6+i)*3;y=-2-u*54;size=1.4-u*.6}
    else if(move==='fall'){x=-30+i*10;y=-58+u*56}
    else if(move==='orbit'){x=Math.cos(a)*29;y=-26+Math.sin(a)*24;turn=a}
    else if(move==='ring'){const g=i*.898;x=Math.cos(g)*30;y=-27+Math.sin(g)*28;turn=g+1.571;size=1.05+Math.sin(t*4+i)*.25}
    else if(move==='burst'){const g=i*.898,r=23+u*13;x=Math.cos(g)*r;y=-27+Math.sin(g)*r;turn=g+1.571;size=1.35-u*.5}
    else{x=-17-u*22;y=-44+i*6.5;size=1.3-u*.5}
    ctx.save();ctx.translate(x,y);ctx.rotate(turn);ctx.scale(size,size);ctx.fill(p,'evenodd');ctx.stroke(p);ctx.restore();
  }
  ctx.restore();
}
/* Fighter figures cut from the codex sheets: 8 across, base rows then veteran rows. */
const ART_NAMES='Ink Solar Turbo Thorn Extreme Align Flower Fire Ice Terror Summon Mimic Gear Void Poison Greed Wind Combo Sniper Hex Saw Alchemy Execution Switch Predator Decay Laser Metal Judgment Mutation Seal Bubble'.split(' ');
const ART=new Image();ART.src=new URL('fighters.png',(document.currentScript&&document.currentScript.src)||location.href).href;
/* Flipbook motion: poses change 12 times a second, like hand-traced frames. Still when reduced motion is on. */
const flip=()=>calm?0:Math.floor(performance.now()*.012);
const hopAt=n=>calm?0:Math.abs(Math.sin((flip()+n*3)*.785))*9;
const boil=n=>calm?0:Math.sin((flip()*7+n)*12.9898)*43758.5%1; // -1..1, held for one frame
/* Each figure is cut out once, with a cream paper rim, a pen edge and a small drop shadow, then reused. */
const CUTS={},PAD=8;
/* Some cells on the sheet keep thin slivers of the next drawing. Erase any loose piece 4px wide or less. */
function trim(c){
  const g=c.getContext('2d'),W=c.width,d=g.getImageData(0,0,W,c.height),a=d.data,seen=new Uint8Array(W*c.height);
  for(let i=0;i<seen.length;i++){
    if(seen[i]||a[i*4+3]<16)continue;
    const part=[i];seen[i]=1;let lo=i%W,hi=lo;
    for(let n=0;n<part.length;n++){const q=part[n],x=q%W;lo=Math.min(lo,x);hi=Math.max(hi,x);
      for(const r of [q-1,q+1,q-W,q+W])if(r>=0&&r<seen.length&&!seen[r]&&a[r*4+3]>=16){seen[r]=1;part.push(r)}}
    if(hi-lo<4)for(const q of part)a[q*4+3]=0;
  }
  g.putImageData(d,0,0);return c;
}
function cutout(col,row){
  const key=col+':'+row;if(CUTS[key])return CUTS[key];
  const make=()=>{const c=document.createElement('canvas');c.width=124+PAD*2;c.height=96+PAD*2;return c};
  const art=make();art.getContext('2d').drawImage(ART,col*124,row*96,124,96,PAD,PAD,124,96);trim(art);
  const silhouette=colour=>{const c=make(),g=c.getContext('2d');g.drawImage(art,0,0);
    g.globalCompositeOperation='source-in';g.fillStyle=colour;g.fillRect(0,0,c.width,c.height);return c};
  const out=make(),g=out.getContext('2d'),ring=(s,r)=>{for(let a=0;a<12;a++)g.drawImage(s,Math.cos(a*.5236)*r,Math.sin(a*.5236)*r)};
  const edge=silhouette('#6b5335');
  g.globalAlpha=.28;g.drawImage(edge,4,6);g.globalAlpha=1;
  if(row<4){ring(edge,5);ring(silhouette('#fffaea'),3.5)} // veteran art has its own splash, which a rim would turn to clutter
  g.drawImage(art,0,0);
  return CUTS[key]=out;
}
/* The team ring says whose fighter it is; guards also carry a team shield. */
function figure(x,y,k,color,name,seed,vet,hop=0){
  const i=ART_NAMES.indexOf(name);if(i<0||!ART.complete||!ART.naturalWidth)return false;
  ctx.save();ctx.translate(x,y);ctx.setLineDash([]);
  ctx.beginPath();ctx.ellipse(0,1,21,7,0,0,7);ctx.globalAlpha=.35;ctx.fillStyle=color;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();
  ctx.save();ctx.translate(boil(seed)*.8,boil(seed+5)*.8-hop);ctx.rotate((seed&1?.035:-.035)+boil(seed+9)*.03);
  const s=78/124,c=cutout(i%8,(i/8|0)+(vet||i?4:0));
  ctx.drawImage(c,-39-PAD*s,-57-PAD*s,c.width*s,c.height*s);ctx.restore();
  if(k!=='atk'){ctx.translate(0,-hop);ctx.fillStyle=color;ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.6;const p=new Path2D('M8-22Q16-19 24-22Q25-9 16-3Q7-9 8-22Z');ctx.fill(p);ctx.stroke(p)}
  ctx.restore();return true;
}
/* Origin is the ground under the dot. Red or blue is the team: ground ring and scarf. */
function runner(x,y,k,color,tier,unit,seed,vet,hop){
  if(unit!==UNITS[0])aura(x,y,unit.c);
  if(figure(x,y,k,color,unit.n,seed,vet,hop))return;
  const lv=Math.max(0,Math.min(3,tier|0)),[line,width,strength]=LEVEL[lv],atk=k==='atk';
  const ink0=unit.c||'#3a2a55',own=vet?ink0:mix(ink0,'#8b7350',.78),skin=mix('#eadcb8',own,vet?.92:Math.min(strength,.6)),dark=mix(own,'#1c100a',.55);
  const oval=(cx,cy,r,n,sq=1)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r*sq]});
  const stroke=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
  const fill=c=>{ctx.fillStyle=c;ctx.fill()};
  const path=(p,w,c=line,closed=false,wob=.7)=>{ink(p,closed,seed+5,wob);stroke(c,w)};
  const shape=(p,paint,w=width,wob=.8)=>{ink(p,true,seed+9,wob);fill(paint);stroke(line,w)};
  const disc=(cx,cy,r,c)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);fill(c)};
  const svg=(d,paint,w=1.6)=>{const p=new Path2D(d);ctx.fillStyle=paint;ctx.fill(p);ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke(p)};
  ctx.save();ctx.translate(x,y);ctx.lineCap=ctx.lineJoin='round';ctx.setLineDash([]);
  if(vet)signature(unit.n,ink0,seed);
  // Masterpiece: a gold halo measured out like a notebook study
  if(lv===3){
    const q=ctx.createRadialGradient(0,-26,8,0,-26,36);q.addColorStop(0,'rgba(255,200,60,.65)');q.addColorStop(1,'rgba(255,200,60,0)');
    disc(0,-26,36,q);
    ctx.beginPath();ctx.arc(0,-28,27,0,7);stroke('#a67c1e',.9);
    for(let i=0;i<12;i++){const a=i*.5236;path([[Math.cos(a)*27,-28+Math.sin(a)*27],[Math.cos(a)*31,-28+Math.sin(a)*31]],.9,'#a67c1e')}
  }
  // Sketch: faint construction lines
  if(!lv){ctx.globalAlpha=.55;path([[-20,-44],[20,-44],[20,-4],[-20,-4],[-20,-44]],.5);path([[0,-55],[0,3]],.6);path([[-21,-22],[21,-22]],.6);ctx.beginPath();ctx.arc(0,-24,20,0,7);stroke('#8b7350',.6);ctx.globalAlpha=1}
  // team ground: a splash and a firm ring, readable at any size
  ctx.globalAlpha=.38;ink(oval(0,1,20,12,.3),true,seed,3);fill(color);ctx.globalAlpha=1;
  ink(oval(0,1,18,14,.28),true,seed+3,.8);stroke(color,2.4);
  // cape, behind everything
  if(lv===3)shape([[-9,-30],[-18,-18],[-23,-2],[-14,-6],[-7,-1],[0,-8],[9,-3],[18,-5],[14,-20],[9,-30]],mix(color,'#2b1a10',.25),1.8);
  // legs and boots, mid-stride when attacking
  const step=atk?(seed&1?3:-3):0;
  for(const [a,b] of [[-6,-9-step],[6,9+step]]){path([[a,-9],[(a+b)/2,-4],[b,-1]],3.2);path([[b-1,0],[b+4,0]],3.6)}
  // body, shading and highlight
  ink(DROP,true,seed,lv?.9:2);fill(skin);
  ctx.save();ctx.clip();
  if(lv){ctx.globalAlpha=lv>1?.4:.22;ctx.beginPath();ctx.arc(-6,-30,27,0,7);ctx.rect(30,-60,-70,70);fill(dark);ctx.globalAlpha=1}
  if(lv>1){ctx.globalAlpha=.55;for(let i=0;i<7;i++)path([[5+i*2,-6-i],[15+i*.5,-17-i*3]],.8,dark);ctx.globalAlpha=1}
  if(lv>1)for(const [bx,by,br] of [[-8,-30,9],[6,-14,11],[-6,-9,7]]){ctx.globalAlpha=.16;ink(oval(bx,by,br,9),true,seed+br,3);fill(dark);ctx.globalAlpha=.1;stroke(dark,1)}
  ctx.globalAlpha=lv?.4:.6;for(let i=0;i<(lv?6:9);i++)path([[7+i*1.6,-38+i*4],[16,-33+i*4]],.6,line,false,.4);
  if(lv>1)for(let i=0;i<5;i++)path([[8+i*2,-20+i*3],[14+i,-6+i]],.6,line,false,.4);
  ctx.globalAlpha=1;
  if(lv===3)for(let i=0;i<14;i++)disc(jit(seed+i,13),-24+jit(seed+i+31,17),.9,'#ffe08a');
  ctx.restore();
  ink(DROP,true,seed,lv?.9:2);stroke(line,width);
  ctx.globalAlpha=.45;ink(DROP,true,seed+17,2.2);stroke(line,.7);ctx.globalAlpha=1;
  if(!lv){ink(DROP,true,seed+31,2.4);stroke(line,.6)}
  else{ctx.globalAlpha=.75;path([[-12,-26],[-10,-33],[-6,-37]],2.2,'#fff6e0');ctx.globalAlpha=1}
  // face: determined brows to attack, steady ones to defend
  for(const e of [-5.5,5.5]){
    disc(e,-31,3.8,'#fff6e0');ctx.beginPath();ctx.arc(e,-31,3.8,0,7);stroke(line,1);
    disc(e+(atk?1:0),-30.6,2,'#1c100a');disc(e+(atk?1.7:.7),-31.4,.7,'#fff6e0');
    if(lv)path([[e-4,atk?-37+(e<0?-1:1.5):-36.5],[e+4,atk?-37+(e<0?1.5:-1):-36.5]],1.9,'#1c100a',false,.3);
  }
  // symbol on a parchment seal, large enough to tell dots apart
  disc(0,-16,9,lv===3?'#f6e3a1':'#f1e6c8');ctx.beginPath();ctx.arc(0,-16,9,0,7);stroke(lv===3?'#8a6512':line,lv?1.5:1);
  ctx.save();ctx.translate(0,-16);ctx.scale(.82,.82);ctx.strokeStyle=lv?mix(own,'#1c100a',.3):'#6d5638';ctx.lineWidth=lv?2.3:1.6;
  ctx.stroke(new Path2D(unit.g||'M0-7Q7 2 4 5Q0 9-4 5Q-7 2 0-7Z'));ctx.restore();
  // team scarf from Ink line up
  if(lv){
    path([[-15,-24],[-8,-23],[0,-24.5],[8,-23],[15,-25]],4.2,color);
    shape([[-13,-23],[-22,-21],[-27,-15],[-20,-17],[-21,-11],[-12,-20]],color,1.2);
  }
  // headgear: a drawn hood, then a gold crown
  if(lv===2)shape([[-14,-35],[-9,-46],[1,-51],[11,-47],[21,-52],[15,-41],[14,-35],[6,-41],[-5,-41]],mix(own,'#2b1a10',.35),1.7);
  if(lv===3)svg('M-11-40L-13-56L-6-49L0-59L6-49L13-56L11-40Q0-44-11-40Z','#e0b23c');
  if(lv===3)for(const [a,b] of [[-13,-56],[0,-59],[13,-56]])disc(a,b,1.8,color);
  // attackers carry a quill lance, defenders a shield
  const gold=lv===3?'#e0b23c':lv?'#c9b48a':'#e0d3b0';
  if(atk){
    path([[9,-3],[25,-44]],2.4);
    svg('M22-37Q18-51 31-60Q35-46 25-35Z',lv?'#f6efdc':'#e6dabb',1.4);path([[23,-38],[30,-55]],.8,line,false,.2);
    if(lv>1)path([[21,-40],[27,-38]],3,color,false,.2);
    disc(15,-18,3.6,skin);ctx.beginPath();ctx.arc(15,-18,3.6,0,7);stroke(line,1.4);
  }else{
    svg('M7-26Q17-23 26-27Q28-9 17-1Q6-9 7-26Z',gold,lv?2:1.3);
    if(lv){svg('M11-22Q17-20 22-23Q23-11 17-6Q11-11 11-22Z',color,1);disc(16.7,-15,2.4,gold)}
    disc(8,-17,3.4,skin);ctx.beginPath();ctx.arc(8,-17,3.4,0,7);stroke(line,1.4);
  }
  ctx.restore();
}

/* Splash of colour round an upgraded unit: a soft glow and three orbiting ink drops. */
function aura(x,y,hex){
  const c=hex?[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join():'255,179,0',turn=calm?0:performance.now()/450;
  ctx.save();ctx.translate(x,y-24);
  const g=ctx.createRadialGradient(0,0,6,0,0,38);g.addColorStop(0,`rgba(${c},.6)`);g.addColorStop(1,`rgba(${c},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,38,0,7);ctx.fill();
  ctx.fillStyle=`rgb(${c})`;
  for(let i=0;i<3;i++){const a=turn+i*2.094;ctx.beginPath();ctx.arc(Math.cos(a)*26,Math.sin(a)*12+4,3.2,0,7);ctx.fill()}
  ctx.restore();
}
