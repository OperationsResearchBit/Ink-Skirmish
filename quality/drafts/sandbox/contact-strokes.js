/* Review-only pointer experiment. No game or server integration.
 * Hunt requires a visible, selected target. Intercept ends at the
 * player's chosen point. Coordinates are normalized to the canvas.
 */
(function (root) {
  "use strict";
  function attach(canvas, options) {
    const o = options || {}, ctx = canvas.getContext("2d");
    let points = [], down = false;
    const point = e => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX-r.left)/r.width, y: (e.clientY-r.top)/r.height };
    };
    function paint() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if (points.length < 2) return;
      ctx.beginPath();
      points.forEach((p,i) => {
        const x=p.x*canvas.width, y=p.y*canvas.height;
        i ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
      });
      ctx.strokeStyle = o.mode === "hunt" ? "#b84a37" : "#315f9b";
      ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.stroke();
    }
    function start(e) {
      if (e.button !== 0) return;
      down=true; points=[point(e)]; canvas.setPointerCapture(e.pointerId);
      paint();
    }
    function move(e) {
      if (!down) return;
      const p=point(e), last=points[points.length-1];
      if (Math.hypot(p.x-last.x,p.y-last.y) > .008) points.push(p);
      paint();
    }
    function end(e) {
      if (!down) return;
      move(e); down=false;
      const valid = o.mode === "intercept" ||
        (o.mode === "hunt" && o.targetVisible === true && o.target);
      if (valid && points.length > 1 && typeof o.onOrder === "function")
        o.onOrder({ type:o.mode, path:points.slice(),
          target:o.mode === "hunt" ? o.target.id : null });
      else if (typeof o.onReject === "function")
        o.onReject("Hunt needs a selected visible target; Intercept needs a drawn path.");
    }
    canvas.addEventListener("pointerdown",start);
    canvas.addEventListener("pointermove",move);
    canvas.addEventListener("pointerup",end);
    canvas.addEventListener("pointercancel",() => { down=false; points=[]; paint(); });
    return { clear() { down=false; points=[]; paint(); },
      destroy() {
        canvas.removeEventListener("pointerdown",start);
        canvas.removeEventListener("pointermove",move);
        canvas.removeEventListener("pointerup",end);
      } };
  }
  root.InkContactStrokes = { attach };
})(typeof window !== "undefined" ? window : this);
