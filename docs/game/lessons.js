/* Lessons: four short chapters, then a first battle with coaching. */
const LESSONS=[
  ['1. Attack','Drag an arrow onto a spot. It counts where the tip lands.'],
  ['Draw style','Flick fast to charge, draw slowly to sneak, or loop near the tip to hit from the other side.'],
  ['2. Defend','Tap Defend and draw a line. It stops one enemy attack on that spot, only from the side (left, centre or right) where you draw its middle.'],
  ['3. Battle','Tap Ready. Orders play out and each taken spot fills with ink.'],
  ['4. Rise','Win 40 XP, draw 20, lose 10. XP climbs the ladder and unlocks new fighters.']];
function lessons(i=0){
  const d=document.createElement('dialog'),[h,p]=LESSONS[i],last=i===LESSONS.length-1;
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;max-width:320px;font-size:16px';
  d.innerHTML=`<h2 style="font-family:'Permanent Marker',cursive">${h}</h2><p>${p}</p><button>${last?'Play the first battle':'Next'}</button> <button>Close</button>`;
  document.body.append(d);
  const [go,no]=d.querySelectorAll('button');
  d.onclose=()=>d.remove();no.onclick=()=>d.close();
  go.onclick=()=>{d.close();if(!last)return lessons(i+1);
    tutOn=true;try{localStorage.removeItem('inkTut')}catch(e){}
    render();if(ws&&ws.readyState===1)play();};
  d.showModal();
}
