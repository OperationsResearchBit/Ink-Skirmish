/* Cream halos so tokens, labels and arrows stand clear of the scenery. Looks only. */
(function(g){
  function halo(c,x,y,r=32,a=.82){
    const s=c.createRadialGradient(x,y,r*.28,x,y,r);
    s.addColorStop(0,`rgba(253,250,242,${a})`);s.addColorStop(.68,`rgba(253,250,242,${a*.65})`);s.addColorStop(1,'rgba(253,250,242,0)');
    c.save();c.fillStyle=s;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();
  }
  // Under-stroke only, so the player's own pen skin stays on top.
  function under(c,pts){
    if(pts.length<2)return;c.save();c.lineCap=c.lineJoin='round';c.strokeStyle='rgba(253,250,242,.84)';c.lineWidth=12;
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore();
  }
  g.CodexContrast={halo,under};
})(window);
