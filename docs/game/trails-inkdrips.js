/* System: Presentation. trails drawing, part 2 of 12. */
/* Drips left where each attacker walked. They keep soaking outward for a few seconds, then stay. */
function inkDrips(t,step){
  const total={},seen={},key=o=>o.team+':'+o.i;
  battle.orders.forEach(o=>total[key(o)]=(total[key(o)]||0)+1);
  battle.orders.forEach((o,n)=>{
    const g=key(o),j=seen[g]=(seen[g]??-1)+1;if(o.k!=='atk')return;
    const spot=SPOTS[o.i],ours=o.team===side,home=[360,ours?690:275],fade=pathFade(o,t,step);
    const path=pathOf(o);
    const slot=(j-(total[g]-1)/2)*Math.min(38,170/total[g]),lane=ours?77:-27;
    for(let i=1;i<18;i++){
      const u=i/18,age=calm?8000:t-u*step;if(age<0||(!calm&&u>t/step)||u>(o.stop??1))break;
      const [x,y]=along(path,u),soak=1-Math.exp(-age/2500),s=n*31+i;
      const px=x+slot*u+jit(s,9),py=y+lane*u+jit(s+5,9);
      pool(px,py,4+soak*(8+Math.abs(jit(s+2,8))),o.team,.34*fade);
      for(let d=0;d<2;d++){const a=s*2.4+d*3,r=4+soak*(9+d*6);pool(px+Math.cos(a)*r,py+Math.sin(a)*r,1.5+soak*3,o.team,.3*fade)}
    }
  });
}
function inkBleed(t,step){
  SPOTS.forEach((s,i)=>{
    const local=t-step*.75;if(local<0)return;
    const g=calm?1:Math.min(1,local/(1600+i*500)),w=[0,1].filter(k=>battle.took[k][i]);
    w.forEach((k,j)=>{
      const cx=s.x+(w.length>1?(j?30:-30):0);pool(cx,s.y,40+g*70,k,.4);
      for(let d=0;d<9;d++){const a=d*2.4+i+k,r=(60+d*37%50)*g;pool(cx+Math.cos(a)*r,s.y+Math.sin(a)*r*.8,5+d%3*3,k,.35)}
    });
  });
}
