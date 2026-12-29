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
