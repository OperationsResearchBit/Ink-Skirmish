/* System: UI. Chapter painting on each Story mission card; Classic cards are unchanged. */
(()=>{
  const card=campCard;
  campCard=(s,i,sv,d)=>{
    const b=card(s,i,sv,d);
    if(campKey!=='inkCamp8')return b;
    const m=new Image(72,70);
    m.src=INK.base+`art/ch${i+1}.webp`;m.alt='';
    m.style.cssText=`float:left;margin:0 10px 4px 0;border-radius:8px;${b.disabled?'filter:grayscale(1);opacity:.55':''}`;
    b.style.display='flow-root';b.prepend(m);return b;
  };
})();
