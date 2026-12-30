/* Campaign: tap placement and resolving a battle with the server's capture rule. */
let campKey='inkCamp';
const campSum=a=>a.reduce((x,y)=>x+y,0);
function campTap(e,cv,sc,me,mode){
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*380/r.height,dist=sc.sp.map(p=>Math.hypot(p[1]-x,p[2]-y)),near=Math.min(...dist),
    k=near<Math.max(44,22*600/r.width)?dist.indexOf(near):-1; // at least a 44px target on small screens
  if(k<0)return false;const cap=mode==='a'?sc.a:sc.d,arr=me[mode];if(campSum(arr)<cap)arr[k]++;else if(arr[k])arr[k]--;return true;
}
function campResolve(i,sc,me,info){
  const m=sc.sp.map((_,k)=>me.a[k]>sc.ed[k]),e=sc.sp.map((_,k)=>sc.ea[k]>me.d[k]),a=m.filter(Boolean).length,b=e.filter(Boolean).length,
    win=a>b,st=win?Math.min(3,1+(a-b>1)+(b===0)):0,sv=campSave();
  sv[i]=Math.max(sv[i]||0,st);try{localStorage.setItem(campKey,JSON.stringify(sv))}catch(x){}
  Sound.result&&Sound.result(win?'Victory':'Defeat');
  info.textContent=`${win?'Victory':a===b?'Stalemate':'Defeat'}: you took ${a}, they took ${b}. `+(win?'★'.repeat(st)+'☆'.repeat(3-st):'Read the scout report and try again.');
  return{me:m,en:e,win};
}
