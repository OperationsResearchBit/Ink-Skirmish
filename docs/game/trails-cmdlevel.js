/* System: Presentation. trails drawing, part 7 of 12. */
const cmdLevel=()=>1+Math.floor((wallet.xp||0)/100);
const cmdPick=()=>{try{const c=localStorage.getItem('inkCmd');return c===null?null:(CMDS.find(x=>x[0]===c&&cmdLevel()>=x[3])||CMDS[0])[0]}catch(e){return null}};
const sendCmd=()=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:'cmd',c:cmdPick()}))};
const INK_CARD='background:#fbf8f1;color:#2b1a10;border:3px solid #2b1a10;border-radius:14px 10px 16px 9px;';
function cmdPicker(done,tip){
  const box=document.createElement('div');box.innerHTML="<b style=\"font-family:'Permanent Marker',cursive;font-size:19px\">Commander ability</b>";
  for(const [id,name,text,lv] of CMDS){
    const b=document.createElement('button'),on=(cmdPick()||'guard')===id;
    b.style.cssText=INK_CARD+'display:block;width:100%;margin:6px 0;padding:8px 12px;text-align:left;'+(on?'box-shadow:4px 4px 0 #2f5bea':'');
    b.innerHTML=`<b>${name}</b>${tip===id?' <span style="color:#d92d20">★ Recommended</span>':''}<br><small>${cmdLevel()<lv?'🔒 Level '+lv+'. ':''}${text}</small>`;b.disabled=cmdLevel()<lv;if(b.disabled)b.style.opacity=.5;
    b.onclick=()=>{try{localStorage.setItem('inkCmd',id)}catch(e){}sendCmd();done(box)};box.append(b);
  }
  return box;
}
function offerCmd(){ // once, after the match that unlocks the army
  setTimeout(()=>{
    if(!armyOpen()||cmdPick()!==null)return;
    const d=document.createElement('dialog');d.style.cssText=INK_CARD+'width:min(90vw,380px)';
    const stopped=battle&&battle.orders.some(o=>o.team===side&&o.stop!==undefined);
    d.append(cmdPicker(()=>{d.close();d.remove()},stopped?'splash':'rally'));document.body.append(d);d.showModal();
  },1500);
}
/* Terrain, washed and hatched beside its spot. */
var land=[];
