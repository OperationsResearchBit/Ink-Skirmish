/* Ink dot units in a codex notebook style: looks only, never strength. Replaces the painter runner.
   Each dot is an ink drop with a face, its symbol on a seal, and gear for its order.
   Each row: name, ink colour, glyph (drawn in a -8..8 box). */

/* First six are free; each later dot costs 20 more XP. */
UNITS.splice(0,UNITS.length,...DOTS.map(([n,c,g],i)=>({id:n.toLowerCase(),n,c,g,xp:Math.max(0,i-5)*20})));
/* The Army list names a look per unit, so give the new rows one without changing the rank ladder. */
Object.setPrototypeOf(TIERS,Object.assign(Object.create(Array.prototype),Object.fromEntries(DOTS.map((d,i)=>[i,{n:'Dot'}]).slice(4))));

/* The Army list has no per-unit look: the four levels apply to every dot. */
document.querySelector('[data-p=army]').addEventListener('click',()=>{
  document.querySelectorAll('#p-army div').forEach(d=>{for(const n of d.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replace(/ · .* look/,'')});
});
