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
const ART=new Image();ART.src=new URL('fighters.webp',(document.currentScript&&document.currentScript.src)||location.href).href;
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
  ctx.save();ctx.translate(x,y);disk(color,tier,unit,seed|0,k,hop||0);ctx.restore();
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
