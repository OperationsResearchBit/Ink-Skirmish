function lobbyHtml(){
    const list=t=>room.seats.slice(t*5,t*5+5).map(n=>n?n+(n===room.you?' (you)':''):'open seat').join('\n');
  return box(30,110,660,70,'big',`Room ${room.code}`,54)
     +box(30,200,660,40,'','Send the invite link. Bots take any open seats.',24)
     +box(40,270,290,258,'soft','Red force\n\n'+list(0),24,'border-radius:12px;padding-top:18px;line-height:32px;color:#d92d20')
     +box(390,270,290,258,'soft','Blue force\n\n'+list(1),24,'border-radius:12px;padding-top:18px;line-height:32px;color:#2f5bea')
     +box(160,570,400,70,'soft','Switch team',32,'border-radius:35px;padding-top:17px')
     +box(100,680,520,110,'sun big',room.host?'Start match':'Waiting for host',48,'border-radius:55px;padding-top:28px');
}
function lobbyTap(p){
    if(inside(p,160,570,400,70)){Sound.tap();tx({t:'swap'})}
    else if(room.host&&inside(p,100,680,520,110)){Sound.tap();tx({t:'begin'})}
}
