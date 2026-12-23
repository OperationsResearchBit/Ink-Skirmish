/* Ink dot units in a codex notebook style: looks only, never strength. Replaces the painter runner.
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
['Mine','#23805a','M-7-3Q0-10 7-3M0-6V8'],
['Yin-Yang','#c2303a',O(7)+'M0-7Q-7-3 0 0T0 7'],
['Light','#7c74c9','M0-8Q1-1 8 0Q1 1 0 8Q-1 1-8 0Q-1-1 0-8'],
['Blessing','#c99a12','M-2-6L0-1L5 1L0 3L-2 8L-4 3L-8 1L-4-1ZM5-8V-3M2.5-5.5H7.5'],
['Bubble','#5b62d6',O(7)+'M-4-1Q-4-4-1-4M4 3h.1'],
['Doom','#4b1d5e','M0-8L2 0L7-5L5 6H-5L-7-5L-2 0Z']];
/* First six are free; each later dot costs 20 more XP. */
UNITS.splice(0,UNITS.length,...DOTS.map(([n,c,g],i)=>({n,c,g,xp:Math.max(0,i-5)*20})));
/* The Army list names a look per unit, so give the new rows one without changing the rank ladder. */
Object.setPrototypeOf(TIERS,Object.assign(Object.create(Array.prototype),Object.fromEntries(DOTS.map((d,i)=>[i,{n:'Dot'}]).slice(4))));

/* The Army list has no per-unit look: the four levels apply to every dot. */
document.querySelector('[data-p=army]').addEventListener('click',()=>{
  document.querySelectorAll('#p-army div').forEach(d=>{for(const n of d.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replace(/ · .* look/,'')});
});

/* Upgrade levels: Sketch, Ink line, Ink wash, Masterpiece. Each is [line, paper, tint strength]. */
const LEVEL=[['#8b7350','#e9dfc4',.15],['#2b1a10','#e4d3ab',.3],['#2b1a10','#d9c293',.55],['#2b1a10','#e8c766',.45]];
/* Origin is the ground under the dot. Red or blue is the team: ground splash and sash. */
function runner(x,y,k,color,tier,unit,seed){
  const lv=Math.max(0,Math.min(3,tier|0)),[line,paper,tint]=LEVEL[lv];
  const oval=(r,cy,n,sq=1)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return [Math.cos(a)*r,cy+Math.sin(a)*r*sq]});
  const stroke=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
  const path=(p,w,c=line,closed=false)=>{ink(p,closed,seed+5,1);stroke(c,w)};
  const fill=c=>{ctx.fillStyle=c;ctx.fill()};
  ctx.save();ctx.translate(x,y);ctx.lineCap=ctx.lineJoin='round';
  if(lv===3){const q=ctx.createRadialGradient(0,-20,6,0,-20,34);q.addColorStop(0,'rgba(255,205,70,.6)');q.addColorStop(1,'rgba(255,205,70,0)');ctx.fillStyle=q;ctx.fillRect(-34,-54,68,68)}
  path([[-22,2],[22,0]],.8,'#8b7350');for(let i=-14;i<14;i+=6)path([[i,3],[i+5,8]],.7,'#8b7350');
  ctx.globalAlpha=lv?.85:.6;ink(oval(15,0,9,.28),true,seed,3);fill(color);ctx.globalAlpha=1;
  path([[-5,-7],[-6,-1],[-10,0]],2.4);path([[5,-7],[6,-1],[10,0]],2.4);
  // body: parchment, then a muted wash of the dot's own ink
  const body=oval(16,-21,12);ink(body,true,seed,lv?1.6:3);fill(paper);
  if(unit.c){ctx.globalAlpha=tint;fill(unit.c);ctx.globalAlpha=1}
  stroke(line,lv?2.2:1.4);
  if(lv<2){ink(body,true,seed+31,3);stroke(line,.7)}
  else{for(const h of [[[5,-10],[13,-18]],[[8,-9],[14,-15]],[[2,-8],[10,-16]]])path(h,.8);path([[-11,-27],[-7,-32]],2.2,'#fff6e0')}
  // symbol, or two eyes on the starter dot
  ctx.save();ctx.translate(0,-23);ctx.scale(.95,.95);
  if(unit.g){ctx.strokeStyle=lv?'#2b1a10':'#6d5638';ctx.lineWidth=lv?2:1.5;ctx.stroke(new Path2D(unit.g))}
  else{ctx.fillStyle=line;for(const ex of [-5,5]){ctx.beginPath();ctx.arc(ex,-1,2.2,0,7);ctx.fill()}}
  ctx.restore();
  if(lv)path([[-15,-15],[0,-10],[15,-16]],4.5,color);
  if(lv>1){const hat=new Path2D(lv===2?'M-12-33Q-2-42 12-54L11-34Q0-39-12-33Z':'M-12-35L-9-48L-3-41L0-52L3-41L9-48L12-35Q0-40-12-35Z');ctx.fillStyle=lv===2?'#8b7350':'#d2a93f';ctx.fill(hat);ctx.strokeStyle=line;ctx.lineWidth=1.6;ctx.stroke(hat)}
  // attackers carry a quill brush, defenders a shield
  const gear=lv===3?'#d2a93f':'#b9a582';
  if(k==='atk'){path([[13,-9],[23,-34]],2.4);ink(oval(4.5,-37,7,1.3),true,seed+9,1);fill(gear);stroke(line,1.6)}
  else{ink([[13,-22],[21,-25],[27,-18],[24,-8],[18,-4],[13,-11]],true,seed+9,1);fill(gear);stroke(line,1.8)}
  ctx.restore();
}
