function homeHtml(){
  return     box(20,110,680,200,'big','Ink\nSkirmish',100,'line-height:100px')
     +box(40,325,640,40,'',tutOn?'First order: hold the Bridge, attack the Village.':'Draw your attack. Draw your defense.',tutOn?24:28)
     +box(40,390,290,258,'soft','Red force\n\nYou ('+(wallet.nick||'Alpha')+')\nBravo\nCharlie\nDelta\nEcho',26,'border-radius:12px;padding-top:18px;line-height:32px;color:#d92d20')
     +box(390,390,290,258,'soft','Blue force\n\nFoxtrot\nGolf\nHotel\nIndia\nJuliett',26,'border-radius:12px;padding-top:18px;line-height:32px;color:#2f5bea')
     +box(100,660,520,116,'sun big',ws&&ws.readyState===1?Mode.kb:'Waking server',58,'border-radius:58px;padding-top:25px')
     +homeExtra();
}
