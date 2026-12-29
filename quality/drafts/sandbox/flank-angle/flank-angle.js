/* Geometry-only experiment; no combat integration. */
var FlankAngle=(function(){
 function unit(x,y){var n=Math.hypot(x,y);return n>1e-6?{x:x/n,y:y/n}:null;}
 function tail(p,d){if(!Array.isArray(p)||p.length<2)return null;var end=p[p.length-1],left=d,at=end;
 for(var i=p.length-2;i>=0;i--){var q=p[i],dx=at.x-q.x,dy=at.y-q.y,n=Math.hypot(dx,dy);if(n>1e-6){if(n>=left){var t=left/n;return unit(dx*t,dy*t);}left-=n;}at=q;}return unit(end.x-at.x,end.y-at.y);}
 function angle(p,f){var a=tail(p,60),b=f&&unit(f.x,f.y);return !a||!b?null:Math.acos(Math.max(-1,Math.min(1,a.x*b.x+a.y*b.y)))*180/Math.PI;}
 return {angle:angle,tail:tail};
}());