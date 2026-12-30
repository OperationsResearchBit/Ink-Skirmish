function homeHtml(){
  return     box(20,110,680,200,'big','Ink\nSkirmish',100,'line-height:100px')
     +box(40,325,640,40,'',tutOn?'First order: hold the Bridge, attack the Village.':'Draw your attack. Draw your defense.',tutOn?24:28)
     +box(FIVE?100:35,702,FIVE?520:390,112,'sun big',offline?'Offline':ws&&ws.readyState===1?Mode.kb:'Waking server',FIVE?58:46,'border-radius:58px;padding-top:'+(FIVE?25:30)+'px')
     +(FIVE?'':box(440,702,245,112,'soft','Player vs.\nRanked ladder',28,'border-radius:30px;padding-top:20px;line-height:36px'))
     +homeExtra();
}
