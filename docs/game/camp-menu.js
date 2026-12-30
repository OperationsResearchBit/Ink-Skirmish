/* System: UI. Campaign mission list: a chapter opens after you win the one before. */
const SCOUT={ad:'Full scout report',a:'Attackers scouted',d:'Defenders scouted','':'No scout report'};
function campCard(s,i,sv,d){
  const ok=i===0||sv[i-1]>0,st=sv[i]||0,b=document.createElement('button');
  b.style.cssText=`display:block;width:100%;margin:8px 0;padding:10px 12px;text-align:left;color:#2b2b2b;border:2px solid ${ok?'#2b2b2b':'#b5ad9d'};border-radius:12px;background:${ok?'#fffdf7':'#e8e1d2'};font:14px Nunito,sans-serif`;
  b.disabled=!ok;
  b.innerHTML=`<b style="font:17px 'Permanent Marker',cursive">${ok?'':'🔒 '}${i+1}. ${s.n}</b><span style="float:right">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span><br>`
    +(ok?`${s.t}<br><small>${s.sp.length} spots · ${s.a} attack, ${s.d} defend · ${SCOUT[s.sc]}</small>`:`<small>Win mission ${i} to unlock</small>`);
  b.onclick=()=>{d.close();campPlay(i)};return b;
}
function campMenu(){
  const d=document.createElement('dialog'),sv=campSave(),won=CAMP.filter((_,i)=>sv[i]>0).length,story=campKey==='inkCamp8';
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(92vw,360px)';
  d.innerHTML=`<h2 style="font-family:'Permanent Marker',cursive;margin:0">${story?'Story Campaign — 8 chapters.':'Classic Campaign — 4 missions.'}</h2><small>${won} of ${CAMP.length} won. Take more spots than your rival.</small>`;
  d.append(drillButton(),labButton());
  if(typeof campUse==='function'){const w=document.createElement('button');w.textContent=story?'Switch to Classic Campaign — 4 missions':'Switch to Story Campaign — 8 chapters';w.style.minHeight='44px';w.onclick=()=>{campUse(!story);d.close();campMenu()};d.append(w)}
  CAMP.forEach((s,i)=>d.append(campCard(s,i,sv,d),reelButton(i)));
  const x=document.createElement('button');x.textContent='Close';x.onclick=()=>d.close();x.style.minHeight='44px';d.append(x);
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
