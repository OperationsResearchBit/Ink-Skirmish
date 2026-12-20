/* Ink Tides helpers: smoothing, value noise, colour mixing. Shared on window.TIDE. */
window.TIDE=(function(){
const T={};
T.clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
T.smooth=(a,b,x)=>{const t=T.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
T.hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vnoise(x,y){
  const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,h=T.hash;
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
T.fbm=(x,y)=>vnoise(x,y)*.55+vnoise(x*2.1+7.3,y*2.1+1.9)*.3+vnoise(x*4.3+3.1,y*4.3+8.7)*.15;
T.PAPER=[255,253,244];T.RED=[255,90,78];T.BLUE=[47,91,234];T.VIOLET=[86,44,140];T.VEIN=[150,120,230];
T.mix=(c,k,a)=>{c[0]+=(k[0]-c[0])*a;c[1]+=(k[1]-c[1])*a;c[2]+=(k[2]-c[2])*a};
return T})();
