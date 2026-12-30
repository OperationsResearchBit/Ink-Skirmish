/* System: Presentation. Sample scene for the EAS-029 board only. */
(()=>{
const c=document.querySelector('canvas').getContext('2d');c.translate(-30,-245);FIELD_ART(c);
const order=(col,dash,p)=>{c.strokeStyle=c.fillStyle=col;c.lineWidth=7;c.setLineDash(dash);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[2],p[3],p[4],p[5]);c.stroke();c.setLineDash([]);
  const a=Math.atan2(p[5]-p[3],p[4]-p[2]);c.save();c.translate(p[4],p[5]);c.rotate(a);c.beginPath();c.moveTo(16,0);c.lineTo(-6,-12);c.lineTo(-6,12);c.fill();c.restore()};
order('#b8292f',[],[140,640,300,520,330,520]);order('#1f5aa6',[16,12],[560,640,540,470,550,400]);
[['spear',140,640],['bow',230,690],['captain',100,700]].forEach(([k,x,y])=>TOKEN_ART(c,x,y,k,'#b8292f'));
[['rider',560,640],['bow',620,690],['spear',180,340]].forEach(([k,x,y])=>TOKEN_ART(c,x,y,k,'#1f5aa6'));
})();
