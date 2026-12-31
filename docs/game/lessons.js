/* Lessons: four short chapters, then a first battle with coaching. */
const LESSONS=[
  ['1. Attack','Drag an arrow onto a spot. The tip picks the spot. The side you come in from picks left, centre or right.'],
  ['Draw style','Flick fast to charge, draw slowly to sneak, or loop near the tip to hit from the other side.'],
  ['2. Defend','Tap Defend and draw a line. It stops one enemy attack on that spot, only from the side (left, centre or right) where you draw its middle. Clean strokes count double: see Drawing drills.'],
  ['3. Battle','Tap Ready. Orders play out and each taken spot fills with ink.'],
  ['4. Rise','Win 40 XP, draw 20, lose 10. XP climbs the ladder and unlocks new fighters.']];
function lessons(i=0){
  const d=document.createElement('dialog'),[h,p]=LESSONS[i],last=i===LESSONS.length-1;
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;max-width:320px;font-size:16px';
  d.innerHTML=`<h2 style="font-family:'Permanent Marker',cursive">${h}</h2><p>${p}</p>${last?'<p><b>Ready to command your army?</b></p><button>Practice drawing</button> ':''}<button>${last?'Play the first battle':'Next'}</button> <button>Close</button>${last?'<p><small>You can practice whenever you like.</small></p>':''}`;
  document.body.append(d);
  const all=[...d.querySelectorAll('button')],[go,no]=all.slice(-2);
  all.forEach(b=>b.style.cssText='min-height:44px;padding:0 14px;margin:0 4px 6px 0');
  if(last){go.style.cssText+=';display:block;width:100%;background:#2b2b2b;color:#fbf8f1;font-weight:900';go.autofocus=true;
    all[0].style.width='100%';all[0].onclick=()=>{d.close();drills(Math.max(0,DRILLS.findIndex((_,n)=>!drillSave()[n])),()=>lessons(i))};}
  d.onclose=()=>d.remove();no.onclick=()=>d.close();
  go.onclick=()=>{d.close();if(!last)return lessons(i+1);
    tutOn=true;try{localStorage.removeItem('inkTut')}catch(e){}
    render();if(ws&&ws.readyState===1)play();};
  d.showModal();
}
