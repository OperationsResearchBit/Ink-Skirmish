/* Optional PixiJS layer, on with ?pixi=1: watercolour territory on each side of the front line.
   It sits over the game canvas and ignores taps. If PixiJS fails to load, the game is unchanged. */
const PixiWash=(()=>{
  const URL_='https://cdn.jsdelivr.net/npm/pixi.js@8.24.0/dist/pixi.min.js';
  let app,g,line=null,drawn='';
  if(new URLSearchParams(location.search).get('pixi')!=='1')return{set(){}};
  const tag=document.createElement('script');tag.src=URL_;
  tag.onload=async()=>{
    const a=new PIXI.Application();
    await a.init({width:660,height:500,backgroundAlpha:0,antialias:true,resolution:Math.min(devicePixelRatio||1,2)});
    a.canvas.style.cssText='position:fixed;z-index:1;pointer-events:none;mix-blend-mode:multiply;display:none';
    g=new PIXI.Graphics();g.filters=[new PIXI.BlurFilter({strength:14,quality:4})];
    a.stage.addChild(g);document.body.append(a.canvas);app=a;a.ticker.add(tick);
  };
  document.head.append(tag);
  function paint(){
    const key=JSON.stringify(line)+side;if(key===drawn)return;drawn=key;g.clear();
    const col=[0xd92d20,0x2f5bea],p=line.map(([x,y])=>[x-30,y-245]);
    for(const [edge,c] of [[-40,col[1-side]],[540,col[side]]]){ // theirs above the line, yours below
      g.moveTo(-40,edge).lineTo(-40,p[0][1]).lineTo(...p[0]);
      for(let i=1;i<p.length;i++){const [ax,ay]=p[i-1],[bx,by]=p[i],mx=(ax+bx)/2;g.bezierCurveTo(mx,ay,mx,by,bx,by)}
      g.lineTo(700,p.at(-1)[1]).lineTo(700,edge).closePath().fill({color:c,alpha:.22});
    }
  }
  function tick(){
    const show=!!battle&&!!line&&(state==='radio'||state==='done');
    app.canvas.style.display=show?'block':'none';
    if(!show)return;
    const r=view.getBoundingClientRect(),W=view.clientWidth,H=view.clientHeight;
    const s=Math.min(W/(Banner.W+40),H/(Banner.H+24)),ox=(W-Banner.W*s)/2,oy=(H-Banner.H*s)/2;
    Object.assign(app.canvas.style,{left:r.left+ox+(Banner.X+30)*s+'px',top:r.top+oy+(Banner.Y+245)*s+'px',width:660*s+'px',height:500*s+'px'});
    paint();
  }
  return{set(p){line=p}};
})();
