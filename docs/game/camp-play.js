/* One campaign battle: place your arrows and shields, tap Ready. Offline, same capture rule as the server. */
const campSave=()=>{try{return JSON.parse(localStorage.getItem(campKey))||[]}catch(e){return[]}};
function campPlay(i){
  const sc=CAMP[i],d=document.createElement('dialog'),cv=document.createElement('canvas'),c=cv.getContext('2d'),info=document.createElement('p'),bar=document.createElement('div'),
    me={a:sc.sp.map(()=>0),d:sc.sp.map(()=>0)},sum=campSum;
  let mode='a',res=null,t0=performance.now(),tr=0,on=true;
  d.className='camp-play';d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(92vw,640px)';
  cv.width=600;cv.height=380;cv.style.cssText='display:block;margin:auto;width:min(100%,80vh);box-sizing:border-box;border:2px solid #2b2b2b;touch-action:manipulation';
  const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;b.style.margin='4px 4px 0 0';b.style.minHeight='44px';bar.append(b);return b};
  const left=()=>sc.a-sum(me.a)||sc.d-sum(me.d);
  function ui(){
    bar.textContent='';
    if(res){btn('Retry',()=>{on=false;d.close();campPlay(i)});if(i<CAMP.length-1&&res.win)btn('Next chapter',()=>{on=false;d.close();campPlay(i+1)});btn('Chapters',()=>{d.close();campMenu()});return}
    campModes(btn,sc,me,mode,m=>{mode=m;ui()});
    const r=btn('Ready',go);r.disabled=!!left();btn('Back',()=>d.close());
  }
  const go=()=>{res=campResolve(i,sc,me,info);tr=performance.now();ui()};
  info.innerHTML=`<b style="font-family:'Permanent Marker',cursive;font-size:20px">${i+1}. ${sc.n}</b><br>${sc.t}<br><small>${campHint(sc)}<br>Tap a spot to place an order; tap again when out to undo.${innerHeight<340?' ':'<br>'}Red is you, blue is them.</small>`;
  cv.onclick=e=>{if(!res&&campTap(e,cv,sc,me,mode))ui()};
  (function loop(now){if(!on)return;campFrame(c,sc,me,res,now,t0,tr);requestAnimationFrame(loop)})(t0);
  d.onclose=()=>{on=false;d.remove()};d.append(info,cv,bar);document.body.append(d);ui();d.showModal();
}
