/* System: Presentation. A small tag on a dot whose terrain affinity is active in the replay. */
(function(){
  const over=fxOver,TAG={forest:['Forest','#3f6b3a'],hill:['Mountain','#6b5a45'],road:['Road link','#8a6a1f']};
  fxOver=function(o,x,y,t,step){
    over(o,x,y,t,step);
    const a=TAG[o.aff];if(!a||t>step*2)return;
    const text=o.strong?a[0]+' strike':a[0];
    ctx.save();ctx.font='700 11px Georgia,serif';ctx.textAlign='center';
    const w=ctx.measureText(text).width+10;
    ctx.fillStyle='#fdfaf2';ctx.strokeStyle=a[1];ctx.lineWidth=1.5;ctx.fillRect(x-w/2,y+8,w,15);ctx.strokeRect(x-w/2,y+8,w,15);
    ctx.fillStyle=a[1];ctx.fillText(text,x,y+19);ctx.restore();
  };
})();
