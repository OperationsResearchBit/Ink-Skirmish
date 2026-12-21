/* Home extras: the other mode, the lessons and the painter ladder. */
const FIVE=INK.mode.startsWith('5v5');
function homeExtra(){
  const up=ws&&ws.readyState===1,t=myTier();
  return box(20,792,210,50,'soft big',FIVE?'Quick play':'5v5 friends',20,'border-radius:25px;padding-top:13px')
    +box(255,792,210,50,'soft big','Campaign',20,'border-radius:25px;padding-top:13px')
    +box(490,792,210,50,'soft big','Learn to play',20,'border-radius:25px;padding-top:13px')
    +box(20,848,680,48,'',TIERS.map((r,i)=>(i<=t?'● ':'○ ')+r.n).join('   ')+'\n'+(up?ladderText():'Waking the studio, up to a minute.'),17,'line-height:23px');
}
function goMode(){location.href=FIVE?'../':'5v5/'}
