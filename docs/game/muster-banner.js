/* System: presentation. Paint player banner previews in Muster. */
INK.musterBanner=function(c,cfg){

    const B=window.BN;if(!B||!B.PAL)return;
    const cv=document.createElement('canvas');cv.width=72;cv.height=96;
    const g=cv.getContext('2d'),P=B.PAL[cfg?.color]||B.PAL[0],sx=72/B.W,sy=96/B.H;
    g.save();g.scale(sx,sy);B.shape(g);g.fillStyle=P.c;g.fill();g.clip();g.fillStyle=g.strokeStyle=P.p;B.drawPat(g,cfg?.pattern||0,B.W,B.H,1);
    g.fillStyle=P.t;g.save();g.translate(B.W/2,B.H*.46);B.emblem(g,cfg?.emblem||0,105);g.restore();
    if(cfg?.skin===1){g.fillStyle='rgba(255,255,255,.10)';for(let y=0;y<B.H;y+=70)g.fillRect(0,y,B.W,8)}
    if(cfg?.skin===2){g.fillStyle='rgba(0,0,0,.12)';for(let x=0;x<B.W;x+=52)g.fillRect(x,0,5,B.H)}
    if(cfg?.skin===3){g.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<B.H;y+=48)for(let x=0;x<B.W;x+=48)g.fillRect(x,y,4,4)}
    g.restore();g.save();g.scale(sx,sy);B.shape(g);g.lineWidth=18;g.strokeStyle=P.t;g.stroke();g.restore();c.append(cv);
};
