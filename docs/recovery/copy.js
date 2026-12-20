/* Recovery dialog: the Copy button (clipboard, with a select-and-Ctrl+C fallback). */
(function(O){
O.copy=function(){
  const R=O.R,shown=O.shown,msg=O.msg;
  if(!R.code)return;
  const pick=()=>{const r=document.createRange();r.selectNodeContents(shown);const s=getSelection();s.removeAllRanges();s.addRange(r)};
  const fail=()=>{pick();let ok=false;try{ok=document.execCommand('copy')}catch(e){}msg.textContent=ok?'Copied.':'Code selected. Press Ctrl+C to copy.'};
  navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(R.code).then(()=>msg.textContent='Copied.',fail):fail();
};
})(window.RCV);
