/* System: Presentation. Without WebGL, copy the painted sheet to the screen in 2D (no ripple effects).
   Hook: load right before cloth-gl in docs/game/files.js. */
(function(){
  const real=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,opts){
    if(this.id!=='view'||type!=='webgl')return real.call(this,type,opts);
    const gl=real.call(this,type,opts); // real WebGL first, on the game's own canvas
    if(gl)return gl;
    const view=this,pen=real.call(view,'2d');let sheet=null,mesh=null;
    window.GL_FALLBACK=true;
    const api={
      texImage2D:(...a)=>{sheet=a[a.length-1]},
      bufferData:(target,data)=>{if(target===34962)mesh=data},
      clear:()=>pen.clearRect(0,0,view.width,view.height),
      drawElements:()=>{
        if(!sheet||!mesh)return;
        // vertex = clip x, clip y, u, v, light. The sheet hangs flat, so two corners place it.
        const at=i=>[(mesh[i]+1)/2*view.width,(1-mesh[i+1])/2*view.height,mesh[i+2],mesh[i+3]];
        const [x0,y0,u0,v0]=at(0),[x1,y1,u1,v1]=at(mesh.length-5);
        const w=(x1-x0)/(u1-u0),h=(y1-y0)/(v1-v0);
        pen.drawImage(sheet,x0-u0*w,y0-v0*h,w,h);
      }
    };
    return new Proxy(api,{get:(o,k)=>o[k]||(()=>({}))}); // shader setup calls do nothing
  };
})();
