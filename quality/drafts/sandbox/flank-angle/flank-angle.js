/* Geometry-only experiment; no combat integration. */
var FlankAngle=(function(){
 function unit(x,y){var n=Math.hypot(x,y);return n>1e-6?{x:x/n,y:y/n}:null;}
 function tail(p,d){
  if(!Array.isArray(p)||p.length<2||!Number.isFinite(d)||d<=0)return null;
  var end=p[p.length-1],left=d,at=end,start=p[0];
  for(var i=p.length-2;i>=0;i--){
   var q=p[i],dx=at.x-q.x,dy=at.y-q.y,n=Math.hypot(dx,dy);
   if(n>1e-6){
    if(n>=left){var t=(n-left)/n;start={x:q.x+dx*t,y:q.y+dy*t};break;}
    left-=n;
   }
   at=q;start=q;
  }
  return unit(end.x-start.x,end.y-start.y);
 }
 function angle(p,f){var a=tail(p,60),b=f&&unit(f.x,f.y);return !a||!b?null:Math.acos(Math.max(-1,Math.min(1,a.x*b.x+a.y*b.y)))*180/Math.PI;}
 return {angle:angle,tail:tail};
}());
if(typeof module!=="undefined")module.exports=FlankAngle;