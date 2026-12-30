/* System: UI. Public Banner API. The rest of banner/ holds the pieces (see boot.js for load order). */
(function(B){
window.Banner={W:B.W,H:B.H,X:B.X,Y:B.Y,mount:B.mount,offline:B.offline,level:B.level,setWallet:B.setWallet,skin:()=>B.cfg.skin|0,
  icon:(c,x,y,s)=>B.icon(c,x,y,s),nameIcon:B.nameIcon,say:t=>B.toast(null,t),invalidate(){B.stale=true},
  paint(ctx){if(B.stale){B.build();B.stale=false}ctx.drawImage(B.layer,0,0,B.W,B.H)}};
})(window.BN);
