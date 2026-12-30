/* Campaign spots, order labels and ink bleed. */
const ME='#d92d20',FOE='#2f5bea';
function drawSpots(c,sc,me,res,bleed){
  c.textAlign='center';c.lineCap='round';const big=sc.art[0]&&sc.art[0][0]==='b';
  const {fn,fa,at}=campLabels(c,sc,big);
  const say=(t,x,y)=>{if(big){const k=c.fillStyle;c.strokeStyle='#f4efdf';c.lineWidth=4;c.lineJoin='round';c.strokeText(t,x,y);c.fillStyle=k}c.fillText(t,x,y)};
  sc.sp.forEach(([n,x,y],i)=>{
    const won=res&&(res.me[i]?ME:res.en[i]?FOE:null);
    if(won){c.globalAlpha=.35;c.fillStyle=won;c.beginPath();c.arc(x,y,46*bleed,0,7);c.fill();c.globalAlpha=1}
    c.strokeStyle='#2b2b2b';c.lineWidth=3;c.beginPath();for(let k=0;k<=24;k++){const a=k/24*6.5,r=26+Math.sin(k*2.3+i)*1.8;k?c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)):c.moveTo(x+r,y)}c.stroke();
    const L=at[i];c.fillStyle='#2b2b2b';c.font=fn+"px 'Permanent Marker',cursive";say(n,L.x,L.n);
    c.font=`900 ${fa}px Nunito,sans-serif`;c.fillStyle=ME;say(`atk ${me.a[i]}  def ${me.d[i]}`,L.x,L.a);
    if(res){c.fillStyle=FOE;say(`atk ${sc.ea[i]}  def ${sc.ed[i]}`,L.x,L.e)}
  });
}
function campFrame(c,sc,me,res,now,t0,tr){
  const p=Math.min(1,(now-t0)/3200);c.fillStyle='#fbf8f1';c.fillRect(0,0,600,380);
  const tip=drawMap(c,sc,p);if(p<1&&tip)markerHand(c,tip[0][0],tip[0][1],'#2b2b2b');else drawSpots(c,sc,me,res,res?Math.max(0,Math.min(1,(now-tr)/900)):0);
}
