/* System: UI. "Drawing drills" entry in the Campaign menu; opens the first drill not yet learned. */
function drillButton(){
  const b=document.createElement('button');
  b.type='button';b.textContent=`✎ Drawing Drills (${drillSave().filter(Boolean).length} of ${DRILLS.length})`;
  b.style.cssText='display:block;width:100%;min-height:44px;margin:8px 0;background:#fffdf7;color:#2b2b2b;border:2px dashed #2b2b2b;border-radius:12px;font:700 15px Nunito,sans-serif';
  b.onclick=()=>{b.closest('dialog').close();drills(Math.max(0,DRILLS.findIndex((_,i)=>!drillSave()[i])))};
  return b;
}
