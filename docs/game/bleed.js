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
    step(){
      if(x1<x0)return;
      const ax=Math.max(1,x0-4),bx=Math.min(BW-2,x1+4),ay=Math.max(1,y0-4),by=Math.min(BH-2,y1+4);
      for(let j=ay;j<=by;j++)for(let i=ax;i<=bx;i++){
        const k=j*BW+i,to=Math.max(d[k-1],d[k+1],d[k-BW],d[k+BW])*FIBRE[k];
        if(to>.1&&to>d[k])d[k]+=(to-d[k])*.1;
        img.data.set([rgb[0],rgb[1],rgb[2],Math.min(.75,d[k])*150],k*4);
      }
      g.putImageData(img,0,0,ax,ay,bx-ax+1,by-ay+1);
    }};
}
