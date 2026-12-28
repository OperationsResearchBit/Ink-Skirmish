function render(){
  let h=box(16,18,230,58,'pill coin',`● ${wallet.coins} coins`,20,'border-radius:22px;padding-top:10px')
   +box(430,10,276,66,'pill lvl',`Level ${1+Math.floor(wallet.xp/100)}, ${wallet.xp%100}/100 XP`,18,'border-radius:22px;padding-top:11px');
  h+=box(470,72,240,26,'hide',`Painter: ${ladderText()}`,13,'line-height:22px');
  if(state==='lobby')h+=Mode.lobby();
  else if(state==='home')h+=homeHtml();
  else h+=playHtml();
  tides.set(state==='lobby'?.5+.25*Math.min(1,Mode.count()/10):ws&&ws.readyState===1?.38:.28);
  sheet.innerHTML=h;$('kb').disabled=Mode.kbOff();refresh();
}
function refresh(){ dirty='paint'; }
