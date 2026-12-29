/* System: presentation. No WebGL (some in-app browsers): draw the same flat sheet with 2D calls. */
function flatGL(){
  const c=view.getContext('2d');
  const real={
    clear:()=>c.clearRect(0,0,view.width,view.height),
    drawElements:()=>{ // pos holds the sheet corners in screen pixels
      const d=view.width/view.clientWidth,[x,y]=pos[0],[X,Y]=pos.at(-1);
      c.drawImage(src,x*d,y*d,(X-x)*d,(Y-y)*d);
    }
  };
  return new Proxy(real,{get:(o,k)=>o[k]||(()=>{})}); // every other WebGL call does nothing
}
