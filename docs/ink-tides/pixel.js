/* Ink Tides: colour of one pixel. u,v in 0..1; t = time, p = progress, fa = front position. */
(function(T){
T.pixel=function(u,v,t,p,fa,spin,fib,x,y){
  const {smooth,fbm,hash,mix,PAPER,RED,BLUE,VIOLET,VEIN}=T;
  // swirl the coordinates around the meeting point
  const dx=u-.5,dy=v-.55,r2=dx*dx+dy*dy,ang=spin*Math.exp(-r2*9);
  const ca=Math.cos(ang),sa=Math.sin(ang);
  const ru=.5+dx*ca-dy*sa;
  const n1=fbm(u*3+t*.06,v*3.5-t*.05);
  const uw=ru+(n1-.5)*.36+.03*Math.sin(v*5+t*.5);
  const A=smooth(fa+.1,fa-.1,uw+(1-v)*.12);
  const B=smooth(1-fa-.1,1-fa+.1,uw-(1-v)*.12);
  const m=A*B;
  const rimA=Math.exp(-(((A-.5)/.2)**2))*(A>.02?1:0);
  const rimB=Math.exp(-(((B-.5)/.2)**2))*(B>.02?1:0);
  const grain=.85+.3*hash(x*1.7,y*1.3);
  const aA=(.2*A+.26*rimA)*grain*(1-m);
  const aB=(.2*B+.26*rimB)*grain*(1-m);
  const vein=.5+.5*Math.sin(uw*42+n1*9-t*.8);
  const col=PAPER.slice();
  const f=fib*8;col[0]+=f;col[1]+=f;col[2]+=f;
  mix(col,RED,aA);mix(col,BLUE,aB);
  const vio=VIOLET.slice();mix(vio,VEIN,vein*.45);
  mix(col,vio,m*(.34+.2*vein)*grain);
  return col;
};
})(window.TIDE);
