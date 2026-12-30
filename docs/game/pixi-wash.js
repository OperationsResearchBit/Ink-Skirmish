/* Optional PixiJS layer, on with ?pixi=1: watercolour territory on each side of the front line (EAS-022).
   It sits over the game canvas and ignores taps. If PixiJS fails to load, the game is unchanged. */
const PixiWash=(()=>{
  if(new URLSearchParams(location.search).get('pixi')!=='1')return{set(){}};
  let app,tex,cv,line=null,drawn='',last=0;
  const tag=document.createElement('script');tag.src='https://cdn.jsdelivr.net/npm/pixi.js@8.24.0/dist/pixi.min.js';
  tag.onload=async()=>{
    try{
      const a=new PIXI.Application();
      await a.init({width:660,height:500,backgroundAlpha:0,resolution:Math.min(devicePixelRatio||1,2)});
      a.canvas.style.cssText='position:fixed;z-index:1;pointer-events:none;mix-blend-mode:multiply;display:none';
      cv=document.createElement('canvas');cv.width=660;cv.height=500;
      tex=PIXI.Texture.from(cv);a.stage.addChild(new PIXI.Sprite(tex));
      document.body.append(a.canvas);app=a;a.ticker.add(tick);
    }catch(e){console.warn('wash off',e)}
  };
  document.head.append(tag);
  function paint(){ // the line moves every frame: redraw at most every 80 ms
    const key=JSON.stringify(line)+side,now=performance.now();
    if(key===drawn||now-last<80)return;drawn=key;last=now;
    PixiWashTexture.draw(cv,line,side);tex.source.update();
  }
  function tick(){
    const show=!!battle&&!!line&&state==='radio'; // result plaques stay untinted
    app.canvas.style.display=show?'block':'none';
    if(!show)return;
    const r=view.getBoundingClientRect(),{s,ox,oy,sy=s}=fit(view.clientWidth,view.clientHeight);
    Object.assign(app.canvas.style,{left:r.left+ox+(Banner.X+30)*s+'px',top:r.top+oy+(Banner.Y+245)*sy+'px',width:660*s+'px',height:500*sy+'px'});
    paint();
  }
  return{set(p){line=p}};
})();
