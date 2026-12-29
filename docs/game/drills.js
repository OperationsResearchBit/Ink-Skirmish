/* System: UI. "Drawing drills" in the Campaign menu. Practice only: no XP, coins or stars. */
function drills(n=0,back){
  let moving;
  const d=document.createElement('dialog'),cv=document.createElement('canvas'),c=cv.getContext('2d'),
    head=document.createElement('p'),say=document.createElement('p'),bar=document.createElement('div');
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(94vw,640px);padding:10px';
  cv.width=660;cv.height=500;cv.style.cssText='display:block;margin:auto;width:min(100%,max(220px,calc((100vh - 200px)*1.32)));border:2px solid #2b2b2b;touch-action:none';
  say.setAttribute('role','status');say.style.cssText='min-height:40px;margin:6px 0;font-weight:900';
  const [name,kind,spot,ask,judge]=DRILLS[n],paint=t=>drillDraw(c,spot,t);
  head.style.margin='0 0 6px';
  head.innerHTML=`<b style="font:20px 'Permanent Marker',cursive">Drill ${n+1} of ${DRILLS.length}: ${name}</b>${drillSave()[n]?' ✓':''}<br>${ask}`;
  const btn=(text,f)=>{const b=document.createElement('button');b.textContent=text;b.onclick=f;b.style.cssText='min-height:44px;margin:0 6px 0 0;padding:0 14px';bar.append(b);return b};
  const go=m=>{moving=1;d.close();drills(m,back)};
  btn('Previous',()=>go(n-1)).disabled=!n;btn('Next drill',()=>go(n+1)).disabled=n===DRILLS.length-1;btn('Close',()=>d.close());
  drillInput(cv,()=>kind,paint,t=>{
    const miss=drawn(t)<MIN_DRAW?'Too short. Drag further.':judge(t);
    if(miss){say.style.color='#b8292f';say.textContent=miss;return}
    drillWin(n);say.style.color='#2f6b3a';say.textContent=`✓ ${name} done. ${drillSave().filter(Boolean).length} of ${DRILLS.length} drills learned.`;
  });
  d.onclose=()=>{d.remove();if(!moving&&back)back()};d.append(head,cv,say,bar);document.body.append(d);d.showModal();paint(null);
}
