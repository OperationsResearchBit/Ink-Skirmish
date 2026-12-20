/* Ink Tides: two inks spread across wet paper and swirl where they meet. Used for the startup bloom and lobby wait.
   const tides = InkTides.create();  tides.set(0.4) (target 0..1);  tides.frame(performance.now());
   tides.paint(ctx, 720, 900) draws into any 2D context at the current transform. Pieces: noise.js, pixel.js. */
(function(root,T){
function create(opts={}){
  const W=opts.w||120,H=opts.h||150;
  const reduce=opts.reducedMotion!=null?opts.reducedMotion:(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  const off=document.createElement('canvas');off.width=W;off.height=H;
  const octx=off.getContext('2d'),img=octx.createImageData(W,H);
  const fibre=new Float32Array(W*H); // paper fibre is the same every frame
  for(let i=0;i<fibre.length;i++)fibre[i]=T.hash(i%W,(i/W)|0)-.5;
  const s={cur:0,target:0,t:0,last:0,still:reduce};
  function render(){
    const t=s.t,p=s.cur,d=img.data,fa=-.1+p*.85,spin=1.25*Math.sin(t*.35);
    let k=0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++,k+=4){
      const c=T.pixel(x/W,y/H,t,p,fa,spin,fibre[y*W+x],x,y);
      d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255;
    }
    octx.putImageData(img,0,0);
  }
  s.set=p=>{s.target=T.clamp(p,0,1)};
  s.moving=()=>Math.abs(s.target-s.cur)>.003;
  s.frame=now=>{
    const dt=s.last?Math.min((now-s.last)/1000,.1):.016;s.last=now;
    s.cur+=(s.target-s.cur)*Math.min(1,dt*.9); // the tide eases in, so first load blooms
    if(!s.still)s.t+=dt;
    render();
  };
  s.paint=(ctx,w,h)=>{
    if(!s.last)s.frame(performance.now());
    const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;
    ctx.drawImage(off,0,0,w,h);ctx.imageSmoothingEnabled=sm;
  };
  return s;
}
root.InkTides={create};
})(typeof window!=='undefined'?window:globalThis,window.TIDE);
