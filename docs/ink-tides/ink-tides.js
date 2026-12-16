/* Ink Tides: two inks spread across wet paper and swirl where they meet.
   A self-contained theme module. Used for the startup bloom and the lobby wait.

   const tides = InkTides.create();
   tides.set(0.4);              // target progress 0..1 (0 = bare paper, 1 = the tides have met)
   tides.frame(performance.now());
   tides.paint(ctx, 720, 900);  // draws into any 2D context at the current transform
*/
(function (root) {
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const fbm = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1 + 7.3, y * 2.1 + 1.9) * .3 + vnoise(x * 4.3 + 3.1, y * 4.3 + 8.7) * .15;

  const PAPER = [255, 253, 244], RED = [255, 90, 78], BLUE = [47, 91, 234], VIOLET = [86, 44, 140], VEIN = [150, 120, 230];
  const mix = (c, k, a) => { c[0] += (k[0] - c[0]) * a; c[1] += (k[1] - c[1]) * a; c[2] += (k[2] - c[2]) * a; };

  function create(opts = {}) {
    const W = opts.w || 120, H = opts.h || 150;
    const reduce = opts.reducedMotion != null ? opts.reducedMotion
      : (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches);
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const octx = off.getContext('2d'), img = octx.createImageData(W, H);
    // Paper fibre is the same every frame, so compute it once.
    const fibre = new Float32Array(W * H);
    for (let i = 0; i < fibre.length; i++) fibre[i] = hash(i % W, (i / W) | 0) - .5;

    const s = { cur: 0, target: 0, t: 0, last: 0, still: reduce };

    function render() {
      const t = s.t, p = s.cur, d = img.data, fa = -.1 + p * .85;
      const spin = 1.25 * Math.sin(t * .35);
      let k = 0;
      for (let y = 0; y < H; y++) {
        const v = y / H;
        for (let x = 0; x < W; x++, k += 4) {
          const u = x / W;
          // swirl the coordinates around the meeting point
          const dx = u - .5, dy = v - .55, r2 = dx * dx + dy * dy, ang = spin * Math.exp(-r2 * 9);
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const ru = .5 + dx * ca - dy * sa;
          const n1 = fbm(u * 3 + t * .06, v * 3.5 - t * .05);
          const uw = ru + (n1 - .5) * .36 + .03 * Math.sin(v * 5 + t * .5);
          const A = smooth(fa + .1, fa - .1, uw + (1 - v) * .12);
          const B = smooth(1 - fa - .1, 1 - fa + .1, uw - (1 - v) * .12);
          const m = A * B;
          const rimA = Math.exp(-(((A - .5) / .2) ** 2)) * (A > .02 ? 1 : 0);
          const rimB = Math.exp(-(((B - .5) / .2) ** 2)) * (B > .02 ? 1 : 0);
          const grain = .85 + .3 * hash(x * 1.7, y * 1.3);
          const aA = (.2 * A + .26 * rimA) * grain * (1 - m);
          const aB = (.2 * B + .26 * rimB) * grain * (1 - m);
          const vein = .5 + .5 * Math.sin(uw * 42 + n1 * 9 - t * .8);
          const col = PAPER.slice();
          const f = fibre[y * W + x] * 8; col[0] += f; col[1] += f; col[2] += f;
          mix(col, RED, aA); mix(col, BLUE, aB);
          const vio = VIOLET.slice(); mix(vio, VEIN, vein * .45);
          mix(col, vio, m * (.34 + .2 * vein) * grain);
          d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
    }

    s.set = p => { s.target = clamp(p, 0, 1); };
    s.moving = () => Math.abs(s.target - s.cur) > .003;
    s.frame = now => {
      const dt = s.last ? Math.min((now - s.last) / 1000, .1) : .016; s.last = now;
      s.cur += (s.target - s.cur) * Math.min(1, dt * .9); // the tide eases in, so first load blooms
      if (!s.still) s.t += dt;
      render();
    };
    s.paint = (ctx, w, h) => {
      if (!s.last) s.frame(performance.now());
      const smoothing = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, w, h); ctx.imageSmoothingEnabled = smoothing;
    };
    return s;
  }
  root.InkTides = { create };
})(typeof window !== 'undefined' ? window : globalThis);
