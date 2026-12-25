/* Illuminated codex pass: gilt frame on the battlefield, gold token rings, gilt menus. Looks only. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`.md>div,dialog[style]{background:#fdfaf2!important;border:2px solid #d4af37!important;box-shadow:inset 0 0 0 3px #fdfaf2,inset 0 0 0 4px #8c6d1f,0 6px 18px rgba(36,23,14,.35)}
.md>button{background:#24170e!important;color:#fdfaf2!important;border-color:#d4af37!important}
#htop{border-bottom-color:#d4af37;box-shadow:0 3px 0 #2d1c10}`;
  document.head.append(css);
  const halo=CodexContrast.halo;
  CodexContrast.halo=function(c,x,y,r,...rest){
    halo.call(this,c,x,y,r,...rest);
    c.save();c.setLineDash([3,3]);c.strokeStyle='#d4af37';c.lineWidth=1.6;c.beginPath();c.arc(x,y,r*.62,0,7);c.stroke();c.restore();
  };
  const land0=drawLand;
  drawLand=function(){
    land0();
    ctx.save();ctx.strokeStyle='#d4af37';ctx.lineWidth=4;ctx.setLineDash([]);ctx.strokeRect(32,247,656,496);
    ctx.strokeStyle='#8c6d1f';ctx.lineWidth=1.2;ctx.setLineDash([6,4]);ctx.strokeRect(39,254,642,482);ctx.restore();
  };
})();
