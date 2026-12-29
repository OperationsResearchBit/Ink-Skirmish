/* Review-only pointer experiment; never loaded by the game.
   Hunt requires a visible selected target; Intercept uses a player point. */
(function(root){
  function attach(canvas,o){
    o=o||{};const ctx=canvas.getContext('2d');let path=[],down=false;
    const pos=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};};
    function paint(){ctx.clearRect(0,0,canvas.width,canvas.height);if(path.length<2)return;ctx.beginPath();path.forEach((p,i)=>i?ctx.lineTo(p.x*canvas.width,p.y*canvas.height):ctx.moveTo(p.x*canvas.width,p.y*canvas.height));ctx.strokeStyle=o.mode==='hunt'?'#b84a37':'#315f9b';ctx.lineWidth=4;ctx.lineCap='round';ctx.stroke();}
    function start(e){if(e.button!==0)return;down=true;path=[pos(e)];canvas.setPointerCapture(e.pointerId);paint();}
    function move(e){if(!down)return;const p=pos(e),q=path[path.length-1];if(Math.hypot(p.x-q.x,p.y-q.y)>.008)path.push(p);paint();}
    function end(e){if(!down)return;move(e);down=false;const ok=o.mode==='intercept'||(o.mode==='hunt'&&o.visibility==='visible'&&o.target&&o.target.id);if(ok&&path.length>1&&o.onOrder)o.onOrder({type:o.mode,path:path.slice(),target:o.mode==='hunt'?o.target.id:null});else if(o.onReject)o.onReject('Hunt needs a visible selected target.');}
    canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',end);
    canvas.addEventListener('pointercancel',()=>{down=false;path=[];paint();});
    return{clear(){down=false;path=[];paint();},destroy(){canvas.removeEventListener('pointerdown',start);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',end);}};
  }
  root.InkContactStrokes={attach};
})(typeof window!=='undefined'?window:this);
