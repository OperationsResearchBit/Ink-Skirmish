/* Presentation: where a squad is stopped, a timber guard and a brief spark show why. Battle replay only, after orders are revealed. */
(function (global) {
  function draw(ctx, x, y, angle, age, still) {
    ctx.save();
    ctx.translate(x, y);
    if (!still && age < 360) {
      const t = age / 360;
      for (const [r, color] of [[8 + t * 26, '#d4af37'], [4 + t * 18, '#b8292f']]) {
        ctx.globalAlpha = 1 - t; ctx.strokeStyle = color; ctx.lineWidth = 4 * (1 - t) + 1;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    ctx.rotate(angle);
    ctx.fillStyle = '#5c4632'; ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.rect(-30, -6, 60, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b8292f'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fdfaf2'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(4, 4); ctx.moveTo(4, -4); ctx.lineTo(-4, 4); ctx.stroke();
    ctx.restore();
  }
  global.InkGuardReadability = { draw };
})(window);
