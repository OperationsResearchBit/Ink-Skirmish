/* Campaign chapter list: a chapter opens after you win the one before. */
function campMenu(){
  const d=document.createElement('dialog'),sv=campSave();
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(92vw,360px)';
  d.innerHTML='<h2 style="font-family:\'Permanent Marker\',cursive;margin:0 0 8px">Campaign</h2>';
  CAMP.forEach((s,i)=>{const b=document.createElement('button'),ok=i===0||sv[i-1]>0,st=sv[i]||0;
    b.style.cssText='display:block;width:100%;margin:6px 0;padding:10px;text-align:left';b.disabled=!ok;
    b.textContent=`${ok?'':'🔒 '}${i+1}. ${s.n}  ${'★'.repeat(st)}${'☆'.repeat(3-st)}`;b.onclick=()=>{d.close();campPlay(i)};d.append(b)});
  const x=document.createElement('button');x.textContent='Close';x.onclick=()=>d.close();d.append(x);
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
