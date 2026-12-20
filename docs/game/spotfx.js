function spotBars(spot,i,local,col){
    const cnt=(k,tm)=>battle.orders.filter(o=>o.k===k&&o.team===tm&&o.i===i).length;
    [0,1].forEach(tm=>{
      const d=cnt('def',tm),a=cnt('atk',1-tm),hit=local>=0?Math.min(a,d):0,y=spot.y+34+tm*15;
      ctx.font='900 12px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#16224a';
      ctx.fillText(tm?'Blue':'Red',spot.x-84,y+6);
      for(let u=0;u<5;u++){
        const x=spot.x-48+u*15;ctx.lineWidth=2;ctx.strokeStyle=col[tm];
        if(u<d-hit){ctx.fillStyle=col[tm];ctx.fillRect(x,y,12,12)}
        else if(u<d){ctx.strokeRect(x+1,y+1,10,10);ctx.beginPath();ctx.moveTo(x+1,y+1);ctx.lineTo(x+11,y+11);ctx.stroke()}
        else{ctx.globalAlpha=.3;ctx.strokeRect(x+1,y+1,10,10);ctx.globalAlpha=1}
      }
      ctx.fillStyle='#16224a';ctx.fillText(`${d} v ${a}${local>=0&&a>d?' falls':''}`,spot.x+32,y+6);
    });
}
function spotLabel(spot,i,local,col){
    if(local>=0){
      const w=battle.took.findIndex(a=>a[i]),both=battle.took[0][i]&&battle.took[1][i];
      const label=both?'Contested':w<0?'Held':w===side?'Captured':'Lost';
      ctx.fillStyle=both||w<0?'#16224a':col[w];ctx.fillRect(spot.x-62,spot.y-70,124,30);
      ctx.fillStyle='#fff';ctx.font='900 19px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,spot.x,spot.y-55);
    }
}
