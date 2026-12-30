/* Optional PixiJS layer, on with ?pixi=1: watercolour territory on each side of the front line.
   It sits over the game canvas and ignores taps. If PixiJS fails to load, the game is unchanged. */
const PixiWash=(()=>{
  const URL_='https://cdn.jsdelivr.net/npm/pixi.js@8.24.0/dist/pixi.min.js';
  let app,tex,cv,line=null,drawn='';
  if(new URLSearchParams(location.search).get('pixi')!=='1')return{set(){}};
  const tag=document.createElement('script');tag.src=URL_;
  tag.onload=async()=>{
    try{
      const a=new PIXI.Application();
      await a.init({width:660,height:500,backgroundAlpha:0,antialias:true,resolution:Math.min(devicePixelRatio||1,2)});
      a.canvas.style.cssText='position:fixed;z-index:1;pointer-events:none;mix-blend-mode:multiply;display:none';
      cv=document.createElement('canvas');cv.width=660;cv.height=500;
      tex=PIXI.Texture.from(cv);a.stage.addChild(new PIXI.Sprite(tex));
      document.body.append(a.canvas);app=a;a.ticker.add(tick);
    }catch(e){app=null}
  };
  document.head.append(tag);
  function paint(){
    if(!window.PixiWashTexture)return;
    const key=JSON.stringify(line)+side;if(key===drawn)return;
    const now=performance.now();if(now-(paint.t||0)<80)return;paint.t=now;drawn=key;
    PixiWashTexture.draw(cv,line,side);
    tex.source.update();
  }
  function tick(){
    if(!app)return;
    const show=!!battle&&!!line&&(state==='radio'||state==='done');
    app.canvas.style.display=show?'block':'none';
    if(!show)return;
    const r=view.getBoundingClientRect(),W=view.clientWidth,H=view.clientHeight;
    const {s,ox,oy,sy=s}=fit(W,H);
    Object.assign(app.canvas.style,{left:r.left+ox+(Banner.X+30)*s+'px',top:r.top+oy+(Banner.Y+245)*sy+'px',width:660*s+'px',height:500*sy+'px'});
    paint();
  }
  return{set(p){line=p}};
})();
