/* One quiet line of numbers per spot, then the result written over the spot's name. */
function spotBars(spot,i,local,col){
  const cnt=(k,tm)=>battle.orders.filter(o=>o.k===k&&o.team===tm&&o.i===i&&o.stop===undefined).length;
  ctx.font='900 17px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  [side,1-side].forEach((tm,row)=>{ // enemy attack on your line is read under your row
    ctx.fillStyle=col[tm];
    ctx.fillText(`${tm?'Red':'Blue'} attack ${cnt('atk',1-tm)} · ${tm?'Blue':'Red'} hold ${cnt('def',tm)}`,spot.x,row?spot.y-86:spot.y+90);
  });
}
/* A small paper tag pinned under a landmark. */


/* Contested spot: the sheet's red and blue ring, spreading in and then breathing. */
function swirl(spot,col,local){
  const m=MAPART.swirl;if(!m.complete||!m.naturalWidth)return;
  const t=calm?5000:local,k=Math.min(1,t/500),s=(.6+.4*k)*(calm?1:1+.025*Math.sin(t/220)),w=196*s,h=w*m.naturalHeight/m.naturalWidth;
  ctx.save();ctx.globalAlpha=k;ctx.globalCompositeOperation='multiply';
  ctx.drawImage(m,spot.x-w/2,spot.y-14-h/2,w,h);ctx.restore();
}
/* Zone capture: ink drops fly in, burst over the landmark, soak in, then the winner's flag goes up. */
