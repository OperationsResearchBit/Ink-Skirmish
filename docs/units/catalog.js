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
