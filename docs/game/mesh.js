function mesh(W,H,s,ox,oy){
  let k=0;
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
    const u=i/N,v=j/M,f=v*amp;
    const a=u*7+v*3-phase,b=u*3-v*6-phase*1.4;
    const z=(Math.sin(a)+.5*Math.sin(b))*f;
    const x=ox+s*(u*Banner.W+z*22+f*f*30*(1+Math.sin(phase*.6)));
    const y=oy+s*(v*Banner.H+Math.cos(a)*f*16-f*v*25+Math.sin(u*Math.PI*4)**2*(1-v)*Math.min(1,v*12)*8);
    pos[j*(N+1)+i]=[x,y];
    const light=Math.min(1.05,1+(Math.cos(a)*.13+Math.cos(b)*.07)*amp*Math.min(1,v*3));
    data.set([x/W*2-1,1-y/H*2,u,v,light],k);k+=5;
  }
}
