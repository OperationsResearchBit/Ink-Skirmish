/* System: Presentation. Places campaign spot labels so they stay readable and do not collide. */
function campLabels(c,sc,big){
  const s=600/(c.canvas.clientWidth||600),fn=Math.max(big?20:17,12*s),fa=Math.max(big?16:13,12*s),
    h=fn+2*fa+6,used=sc.sp.map(p=>[p[1]-28,p[2]-28,56,56]),
    hit=(a,b)=>Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));
  const at=sc.sp.map(([n,x,y])=>{
    c.font=fn+"px 'Permanent Marker',cursive";let w=c.measureText(n).width;
    c.font=`900 ${fa}px Nunito,sans-serif`;w=Math.max(w,c.measureText('atk 0  def 0').width)+(innerHeight>340?6:fa); // wider gap on short landscape
    let best,low=Infinity;
    for(const [l,t] of [[x-w/2,y+29],[x-w/2,y-29-h],[x+30,y-h/2],[x-30-w,y-h/2],[x+14,y+29],[x-14-w,y+29],[x+14,y-29-h],[x-14-w,y-29-h],[x-w/2,y+46],[x-w/2,y-46-h],[x+44,y+8],[x-44-w,y+8],[x+44,y-8-h],[x-44-w,y-8-h]]){
      const b=[Math.max(1,Math.min(599-w,l)),Math.max(1,Math.min(379-h,t)),w,h],o=used.reduce((v,u)=>v+hit(b,u),0);
      if(o<low){best=b;low=o}if(!o)break;
    }
    used.push(best);return{x:best[0]+w/2,n:best[1]+fn*.9,a:best[1]+fn+fa+2,e:best[1]+fn+2*fa+3};
  });
  return{fn,fa,at};
}
