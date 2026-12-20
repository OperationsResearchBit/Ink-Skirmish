/* Line skins: crayon, pencil, powder. Cosmetic only.
   Skins.line(ctx, points, skin, width) draws a path in the current strokeStyle, lineWidth, globalAlpha and dash,
   so the team color and the solid-attack / dashed-defense cue never change. 0 = Ink (plain). */
(function (root) {
  const NAMES = ['Ink', 'Crayon', 'Pencil', 'Powder'];
  const h = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x) - 0.5; }; // steady noise, no flicker
  function scratch(ctx, p, jx, seed) {
    ctx.beginPath();
    p.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q[0] + h(i * 7 + seed) * jx, q[1] + h(i * 7 + seed + 3) * jx));
    ctx.stroke();
  }
  function line(ctx, p, skin, w) {
    if (!p || p.length < 2) return;
    const a = ctx.globalAlpha, lw = ctx.lineWidth;
    if (skin === 1) { // crayon: waxy, uneven passes
      ctx.globalAlpha = a * 0.6; ctx.lineWidth = w * 0.55;
      for (let k = 0; k < 3; k++) scratch(ctx, p, w * 0.5, k * 31);
      ctx.globalAlpha = a * 0.3; ctx.lineWidth = w * 0.9; scratch(ctx, p, 0, 0);
    } else if (skin === 2) { // pencil: several thin hatched passes
      ctx.globalAlpha = a * 0.95; ctx.lineWidth = Math.max(1.8, w * 0.28);
      const d0 = ctx.getLineDash(), e = (w - ctx.lineWidth) * 0.8; // keep marks as long as the dashed defense marks
      if (d0.length) ctx.setLineDash([d0[0] + e, Math.max(2, d0[1] - e)]);
      for (let k = 0; k < 4; k++) scratch(ctx, p, w * 0.45, k * 53);
      ctx.setLineDash(d0);
    } else if (skin === 3) { // powder: scattered grains
      const dash = ctx.getLineDash(), on = dash.length ? dash[0] + w * 0.5 : 1e9, period = dash.length ? dash[0] + dash[1] : 1e9;
      ctx.fillStyle = ctx.strokeStyle; ctx.globalAlpha = a * 0.85; ctx.beginPath();
      let s = 0;
      for (let i = 1; i < p.length; i++) {
        const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], d = Math.hypot(dx, dy) || 1;
        for (let t = 0; t < d; t += 3) {
          const pos = s + t;
          if (pos % period > on) continue;
          const x = p[i - 1][0] + (dx / d) * t, y = p[i - 1][1] + (dy / d) * t, id = Math.floor(pos / 3) * 5;
          for (let k = 0; k < 5; k++) {
            const ang = h(id + k) * 12.6, r = Math.abs(h(id + k + 0.5)) * (dash.length ? 0.9 : 1.7) * w * 0.6, g = 1.2 + Math.abs(h(id + k + 0.9)) * 2.2;
            ctx.moveTo(x + Math.cos(ang) * r + g, y + Math.sin(ang) * r); ctx.arc(x + Math.cos(ang) * r, y + Math.sin(ang) * r, g, 0, 6.3);
          }
        }
        s += d;
      }
      ctx.fill();
    } else { // ink
      ctx.beginPath(); ctx.moveTo(...p[0]); for (const q of p) ctx.lineTo(...q); ctx.stroke();
    }
    ctx.globalAlpha = a; ctx.lineWidth = lw;
  }
  root.Skins = { NAMES, line };
})(window);
