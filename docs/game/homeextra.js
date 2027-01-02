/* Home menu: four hand-lettered buttons and the fighter ladder. Army stays locked until a few matches are played. */
const FIVE=INK.mode.startsWith('5v5');
const MENU=[[35,390,'Campaign','8 story chapters · Drawing Drills included.'],[370,390,'Learn to play','4 short lessons'],[35,578,FIVE?'Quick play':'5v5 with friends',FIVE?'Jump into a match':'Play on a team'],[370,578,'Army','']];
function menuBox([x,y,t,s],i){
  const lock=i===3&&!armyOpen();if(i===3)s=lock?`Unlocks after ${ARMY_GAMES} matches (${gamesPlayed()} of ${ARMY_GAMES})`:'Build and buy your dot fighters';
  return box(x,y,315,108,'soft','',20,`border-radius:14px;${lock?'background:#e8e1d2':''}`)
    +box(x,y+20,315,38,'big',(lock?'🔒 ':'')+t,32,`color:${lock?'#8a8173':'#2b2b2b'}`)+box(x,y+68,315,22,'',s,15,`color:${lock?'#8a8173':'#5a5346'}`);
}
function homeExtra(){
  const up=ws&&ws.readyState===1;
  return MENU.map(menuBox).join('')+box(20,825,680,60,'',up?`Painter (from XP): ${ladderText()}`+(rankText()?'\n'+rankText():''):'Waking the studio, up to a minute.',19,'line-height:27px');
}
function goMode(){location.href=FIVE?'../':'5v5/'}
