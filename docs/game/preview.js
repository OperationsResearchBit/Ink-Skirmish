function drawPreview(){
    const pulse=6*Math.sin(performance.now()/180),A=strokeSpot('atk'),D=strokeSpot('def');
    if(tutOn){
      if(!(A&&A.i===2)){ctx.strokeStyle='#d92d20';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[2].x,SPOTS[2].y,58+pulse,0,7);ctx.stroke()}
      if(!(D&&D.i===1)){ctx.strokeStyle='#2f5bea';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(SPOTS[1].x,SPOTS[1].y,58+pulse,0,7);ctx.stroke()}
      ctx.setLineDash([]);
    }
    for(const [k,s] of [['atk',A],['def',D]])if(s){
      const c=k==='atk'?'#d92d20':'#2f5bea',o=SPOTS[s.i];
      ctx.globalAlpha=1;ctx.setLineDash([]);ctx.strokeStyle=c;ctx.lineWidth=5;ink(ringPts(o.x,o.y,44,44,24),true,s.i+5,3);ctx.stroke();
      dot(s.pt[0],s.pt[1],k==='def'?9:6,c);
      const txt=(k==='atk'?'Attacking: ':'Holding: ')+o.n+(s.far?' (off target)':''),w=ctx.measureText(txt).width;
      ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      const bw=ctx.measureText(txt).width+16,by=o.y+(k==='atk'?-86:-62);
      ctx.fillStyle='#fbf8f1';ctx.fillRect(o.x-bw/2,by-12,bw,24);ctx.fillStyle=c;ctx.fillText(txt,o.x,by);splat(o.x,by+12,c,s.i*7+(k==='atk'?1:2));
    }
}
