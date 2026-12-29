/* Army tab: the ladder, and which unit you field to attack and defend. Looks only. */
const UNITS=[{n:'Runner',xp:0,hat:'helm'},{n:'Pushpin Knight',xp:60,hat:'pin'},{n:'Inkblot Brute',xp:150},{n:'Quill Lancer',xp:400,hat:'quill'}];
const army={atk:0,def:0};
try{Object.assign(army,JSON.parse(localStorage.getItem('inkArmy')))}catch(e){}
const unitFor=k=>{const u=UNITS[army[k]];return u&&wallet.xp>=u.xp?u:UNITS[0]};
const isVet=k=>{const s=(wallet.squad||{})[k];return !!s&&s.r>=2&&!s.hurt};
