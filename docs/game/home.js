function homeHtml(){
  return     box(20,110,680,200,'big','Ink\nSkirmish',100,'line-height:100px')
     +box(40,325,640,40,'',tutOn?'First order: hold the Bridge, attack the Village.':'Draw your attack. Draw your defense.',tutOn?24:28)
     +box(20,390,680,258,'soft','',20,'border-radius:12px')
     +box(100,660,520,116,'sun big',ws&&ws.readyState===1?Mode.kb:'Waking server',58,'border-radius:58px;padding-top:25px')
     +homeExtra();
}
