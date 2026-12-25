/* Forest canopy blocks sight: a soft ink shadow behind each cluster, seen from a friendly viewer.
   Shadows only. Enemy blots still come solely from the server's heard contacts (fog-wash.js). */
(function(g){
  function shadow(c,v,tree){
    const dist=Math.hypot(tree.x-v.x,tree.y-v.y),max=v.sightRadius||140;
    if(dist>max||dist<tree.r+6)return;
    const a=Math.atan2(tree.y-v.y,tree.x-v.x),s=Math.asin(Math.min(.95,tree.r*.92/dist));
    const at=(o,ang,d)=>[o.x+Math.cos(ang)*d,o.y+Math.sin(ang)*d];
    c.save();c.beginPath();c.arc(v.x,v.y,max,0,7);c.clip(); // no shadow beyond what this viewer could see
    c.beginPath();c.moveTo(...at(tree,a-s,tree.r*.5));c.lineTo(...at(v,a-s,max));c.lineTo(...at(v,a+s,max));c.lineTo(...at(tree,a+s,tree.r*.5));c.closePath();c.fill();c.restore();
  }
  g.CanopySight={shadow};
})(window);
