/* System: units. Codex glyph helper and first half of dot catalogue. */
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
];
