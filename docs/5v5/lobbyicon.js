function lobbyIcon(ctx){
  const NM=['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett'];
  if(room){const i=NM.indexOf(room.you);if(i>=0)Banner.nameIcon(ctx,room.you+' (you)',i<5?185:535,270+18+32*(2+i%5)+16,24,30)}
}
