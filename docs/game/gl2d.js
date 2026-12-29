/* System: presentation. If WebGL cannot draw (none, bad shaders, lost context, refused upload), use 2D. */
const flatSheet=c=>()=>{ // pos holds the sheet corners in screen pixels
  const d=view.width/view.clientWidth,[x,y]=pos[0],[X,Y]=pos[pos.length-1];
  c.drawImage(src,x*d,y*d,(X-x)*d,(Y-y)*d);
};
function noDraw(){
  const m=document.createElement('p');m.id='nodraw';m.textContent='The battlefield could not be drawn. Reload, or try another browser.';
  m.style.cssText='position:fixed;left:16px;right:16px;top:35%;z-index:100000;padding:16px;background:#fffdf7;color:#222;text-align:center';
  document.body.append(m);
}
function flatGL(){ // no WebGL at startup: draw on the game canvas itself
  const c=view.getContext('2d');if(!c)noDraw();
  const real=c?{clear:()=>c.clearRect(0,0,view.width,view.height),drawElements:flatSheet(c)}:{};
  return new Proxy(real,{get:(o,k)=>o[k]||(()=>{})});
}
function flatGuard(g,pr){ // the canvas already holds WebGL, so later failures draw on a layer above it
  if(!window.WebGLRenderingContext||!(g instanceof WebGLRenderingContext))return;
  let over;const upload=g.texImage2D.bind(g);
  const swap=()=>{
    if(over)return;
    over=document.createElement('canvas');over.id='flat';
    const c=over.getContext('2d');if(!c)return noDraw();
    over.style.cssText='position:fixed;pointer-events:none;z-index:1';view.after(over);
    view.style.opacity=0; // still takes touches, hides any stale frame
    g.clear=()=>{
      const r=view.getBoundingClientRect();
      over.width=view.width;over.height=view.height;
      Object.assign(over.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
    };
    g.drawElements=flatSheet(c);
  };
  // Pages loaded from local files (packaged apps) refuse the upload: tainted canvas.
  g.texImage2D=(...a)=>{try{upload(...a)}catch(e){swap()}};
  view.addEventListener('webglcontextlost',swap);
  if(g.getProgramParameter(pr,35714)===false){console.error('Shader link failed: '+g.getProgramInfoLog(pr));swap()}
}
