/* Presentation: cosmetic wet-to-dry quill. Ink starts full and thins with drawn length. No length limit. */
(function (global) {
  const dryness = d => Math.min(1, Math.max(0, (d - 110) / 440));
  function attack(ctx, line, color) {
    const base = ctx.globalAlpha;
    let d = 0;
    ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
    for (let i = 1; i < line.length; i++) {
      const [x, y] = line[i - 1], [u, v] = line[i], len = Math.hypot(u - x, v - y);
      if (!len) continue;
      d += len;
      const k = dryness(d), w = line.w[i] * (1.1 - .6 * k), nx = -(v - y) / len, ny = (u - x) / len;
      const seg = (off, width, alpha) => { ctx.globalAlpha = base * alpha; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x + nx * off, y + ny * off); ctx.lineTo(u + nx * off, v + ny * off); ctx.stroke(); };
      seg(0, Math.max(3, w), .94 - .34 * k);
      if (k > .35) { seg(w * .75, 1.5, .45); seg(-w * .75, 1.5, .3); }
    }
    ctx.restore();
  }
  function fade(ctx, line, rgb) {
    const [x, y] = line[0], [u, v] = line[line.length - 1], g = ctx.createLinearGradient(x, y, u, v);
    g.addColorStop(0, `rgba(${rgb},.94)`); g.addColorStop(1, `rgba(${rgb},.5)`);
    return g;
  }
  global.InkDryQuill = { attack, fade };
})(window);
