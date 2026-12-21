/* Ink spill: a taken spot floods with the winner's pigment, ragged edge and spatter, and stays.
   Both colours bleed into each other if contested. Reduced motion: it just appears. */
function inkBlots(t,step,col){
  SPOTS.forEach((s,i)=>{
    const local=t-step*(i+1),w=[0,1].filter(k=>battle.took[k][i]);
    if(local<0||!w.length)return;
    const g=calm?1:1-Math.pow(1-Math.min(1,local/1400),3);
    ctx.save();ctx.globalCompositeOperation='multiply';
    w.forEach((k,n)=>{
      const cx=s.x+(w.length>1?(n?34:-34):0),seed=i*37+k*11;
      ctx.fillStyle=col[k];
      for(const [size,alpha] of [[108,.14],[84,.2],[56,.28]]){ // pale edge, dark heart
        const pts=Array.from({length:22},(_,a)=>{
          const r=size*g*(.8+Math.abs(jit(seed+a*3+size,.55))),q=a*.2856;
          return[cx+Math.cos(q)*r,s.y+Math.sin(q)*r*.8];
        });
        ctx.globalAlpha=alpha;ink(pts,true,seed,6);ctx.fill();
      }
      ctx.globalAlpha=.45;
      for(let a=0;a<16;a++){ // thrown drops
        const q=a*2.4+seed,d=(80+Math.abs(jit(seed+a,55)))*g;
        ctx.beginPath();ctx.arc(cx+Math.cos(q)*d,s.y+Math.sin(q)*d*.8,(1.5+Math.abs(jit(a+seed+9,5)))*g,0,7);ctx.fill();
      }
    });
    ctx.restore();
  });
}
