/* System: UI. Swipe the Options control to open and close its panel. */
INK.drawerGear=()=>{
const gear=document.getElementById('gear'),opts=document.getElementById('opts');
  let y=null,skip=false;
  gear.addEventListener('pointerdown',e=>{y=e.clientY;gear.setPointerCapture(e.pointerId)});
  gear.addEventListener('pointercancel',()=>y=null);
  gear.addEventListener('pointerup',e=>{
    if(y===null)return;
    const dy=e.clientY-y;y=null;
    if(Math.abs(dy)<18)return; // a tap: the normal click handles it
    if((dy<0)===opts.hidden)gear.click();
    skip=true;setTimeout(()=>skip=false,0);
  });
  addEventListener('click',e=>{if(skip&&e.isTrusted&&e.target===gear){e.stopImmediatePropagation();skip=false}},true);
};
