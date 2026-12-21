/* Campaign spots, order labels and ink bleed. */
const ME='#d92d20',FOE='#2f5bea';
function drawSpots(c,sc,me,res,bleed){
  c.textAlign='center';c.lineCap='round';
  sc.sp.forEach(([n,x,y],i)=>{
    const won=res&&(res.me[i]?ME:res.en[i]?FOE:null);
    if(won){c.globalAlpha=.35;c.fillStyle=won;c.beginPath();c.arc(x,y,46*bleed,0,7);c.fill();c.globalAlpha=1}
    c.strokeStyle='#2b2b2b';c.lineWidth=3;c.beginPath();for(let k=0;k<=24;k++){const a=k/24*6.5,r=26+Math.sin(k*2.3+i)*1.8;k?c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)):c.moveTo(x+r,y)}c.stroke();
    c.fillStyle='#2b2b2b';c.font="17px 'Permanent Marker',cursive";c.fillText(n,x,y+46);
    c.font='900 13px Nunito,sans-serif';c.fillStyle=ME;c.fillText(`atk ${me.a[i]}  def ${me.d[i]}`,x,y+62);
    if(res){c.fillStyle=FOE;c.fillText(`atk ${sc.ea[i]}  def ${sc.ed[i]}`,x,y-36)}
  });
}
function campFrame(c,sc,me,res,now,t0,tr){
  const p=Math.min(1,(now-t0)/1800);c.fillStyle='#fbf8f1';c.fillRect(0,0,600,380);
  const tip=drawMap(c,sc,p);if(p<1&&tip)markerHand(c,tip[0][0],tip[0][1],'#2b2b2b');else drawSpots(c,sc,me,res,res?Math.min(1,(now-tr)/900):0);
}
