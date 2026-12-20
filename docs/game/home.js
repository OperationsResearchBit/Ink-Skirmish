function homeHtml(){
  return     box(20,110,680,200,'big','Ink\nSkirmish',100,'line-height:100px')
     +box(40,325,640,40,'',tutOn?'First order: hold the Bridge, attack the Village.':'Draw your attack. Draw your defense.',tutOn?24:28)
     +box(40,390,290,258,'red','Red force\n\nYou ('+(wallet.nick||'Alpha')+')\nBravo\nCharlie\nDelta\nEcho',26,'border-radius:12px;padding-top:18px;line-height:32px')
     +box(390,390,290,258,'blue','Blue force\n\nFoxtrot\nGolf\nHotel\nIndia\nJuliett',26,'border-radius:12px;padding-top:18px;line-height:32px')
     +box(100,660,520,116,'sun big',ws&&ws.readyState===1?Mode.kb:'Waking server',58,'border-radius:58px;padding-top:25px')
     +box(60,802,600,70,'',(ws&&ws.readyState===1?'Win: 50 coins, 40 XP. First win each day: +25 coins.\nDraw: 25 and 20. Loss: 10 and 10.':'Waking the studio. The free server can take up to a minute.\nThe ink is on its way.'),21,'line-height:32px');
}
