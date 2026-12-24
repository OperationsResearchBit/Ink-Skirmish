/* Wet ink: a low-res field over the battle paper (3 sheet units per cell). Ink wicks outward along paper
   fibres, fading with each step, so the soft edge stays a few units wide. */
const BW=220,BH=167,FIBRE=Float32Array.from({length:BW*BH},(_,i)=>{
  const x=i%BW,y=i/BW|0;return .2+.55*Math.min(1,Math.abs(Skins.h((x>>2)*7+y*131))+Math.abs(Skins.h(x*311+(y>>1)*17)))});
function Bleed(rgb){
  const cv=document.createElement('canvas');cv.width=BW;cv.height=BH;
  const g=cv.getContext('2d'),img=g.createImageData(BW,BH),d=new Float32Array(BW*BH);
  let x0=BW,y0=BH,x1=0,y1=0;
  return{canvas:cv,
    drop(x,y,r){ // sheet units
      const cx=(x-30)/3,cy=(y-245)/3,n=r/3;
      for(let j=Math.max(1,cy-n|0);j<=Math.min(BH-2,cy+n);j++)for(let i=Math.max(1,cx-n|0);i<=Math.min(BW-2,cx+n);i++)
        if(Math.hypot(i+.5-cx,j+.5-cy)<=n+.3){d[j*BW+i]=1;x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j)}
    },
    step(n=1){
      if(x1<x0)return;
      let ax,bx,ay,by;
      for(;n>0&&x1>=x0;n--){ // only cells near ink that is still moving
        ax=Math.max(1,x0-2);bx=Math.min(BW-2,x1+2);ay=Math.max(1,y0-2);by=Math.min(BH-2,y1+2);
        x0=BW;y0=BH;x1=0;y1=0;
        for(let j=ay;j<=by;j++)for(let i=ax;i<=bx;i++){
          const k=j*BW+i,to=Math.max(d[k-1],d[k+1],d[k-BW],d[k+BW])*FIBRE[k];
          if(to>.1&&to-d[k]>.01){d[k]+=(to-d[k])*.1;x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j)}
          paint(i,j);
        }
        g.putImageData(img,0,0,ax,ay,bx-ax+1,by-ay+1);
      }
    }};
  function paint(i,j){ // pigment pools at the rim: darker and denser where wet ink meets dry paper
    const k=j*BW+i,v=d[k],rim=v>.1&&Math.min(d[k-1],d[k+1],d[k-BW],d[k+BW])<.1,m=rim?.62:1;
    img.data.set([rgb[0]*m,rgb[1]*m,rgb[2]*m,Math.min(.75,v)*(rim?270:125)],k*4);
  }
}
