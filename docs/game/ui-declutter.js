/* UI: a brief gold chevron on a token that broke through, in place of a floating "Through!" pill. */
(function (global) {
  function chevron(ctx, x, y, progress, still) {
    if (progress >= 1) return;
    ctx.save();
    ctx.translate(x, y - 26 - (still ? 0 : progress * 14));
    ctx.globalAlpha = still ? 1 : 1 - progress * progress;
    ctx.lineCap = ctx.lineJoin = 'round';
    for (const [color, width] of [['#2b1a10', 9], ['#d4af37', 5]]) {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
      for (const dy of [0, -10]) { ctx.moveTo(-13, 6 + dy); ctx.lineTo(0, -5 + dy); ctx.lineTo(13, 6 + dy); }
      ctx.stroke();
    }
    ctx.restore();
  }
  global.InkUIDeclutter = { chevron };
})(window);
