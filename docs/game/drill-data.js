/* System: Strategy. Drawing drills: each judges a stroke with the game's own spot, side and style rules. */
const drillAt=(t,i)=>{const s=spotFor(t);return s&&s.i===i&&!s.far?s:null};
const drillStyle=(i,want,tip)=>t=>!drillAt(t,i)?'The tip must land on '+SPOTS[i].n+'.':styleOf(t)===want?'':tip;
const drillGuard=(i,side)=>t=>{const s=drillAt(t,i);if(!s)return'The middle of the line must sit on '+SPOTS[i].n+'.';
  return sideOf('def',i,sentPts(t).map(clampPt))===side?'':'Move the middle of the line further '+SIDES[side]+'.'};
const drillClean=(k,i)=>t=>!drillAt(t,i)?'Place it on '+SPOTS[i].n+'.':
  isClean(k,sentPts(t).map(clampPt),SPOTS[i].x,SPOTS[i].y)?'':k==='atk'?'One smooth line, ending at the centre.':'One smooth line, middle near the centre.';
const DRILLS=[
  ['Aim','atk',0,'Draw an arrow that ends on the ringed spot.',t=>drillAt(t,0)?'':'The tip must land on '+SPOTS[0].n+'.'],
  ['Charge','atk',1,'Flick a fast arrow onto the spot.',drillStyle(1,'charge','Faster. Flick it in one quick move.')],
  ['Sneak','atk',2,'Draw a slow, steady arrow onto the spot.',drillStyle(2,'sneak','Slower. Creep the whole way there.')],
  ['Loop','atk',1,'Make a small loop near the tip, then finish on the spot.',drillStyle(1,'loop','Cross your own line near the end.')],
  ['Guard left','def',0,'Draw a short line with its middle on the left side of the spot.',drillGuard(0,0)],
  ['Guard right','def',2,'Draw a short line with its middle on the right side of the spot.',drillGuard(2,2)],
  ['Clean arrow','atk',1,'One smooth arrow ending at the centre. In a match it counts double.',drillClean('atk',1)],
  ['Clean guard','def',1,'One smooth line, middle near the centre. It counts double.',drillClean('def',1)]];
const drillSave=()=>{try{return JSON.parse(localStorage.getItem('inkDrills'))||[]}catch(e){return[]}};
function drillWin(n){const v=drillSave();v[n]=1;try{localStorage.setItem('inkDrills',JSON.stringify(v))}catch(e){}}
