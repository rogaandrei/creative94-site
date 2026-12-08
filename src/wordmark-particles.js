/* ==========================================================
   HERO WORDMARK — particle effect (inspired by gather.be-of-dao.com)
   The real <h1> stays in the page (SEO / screen readers) and sets the
   size + position; the canvas redraws it as tens of thousands of points
   that gather into the letters, drift slightly, scatter away from the
   mouse and re-form.
   Skipped with prefers-reduced-motion (the normal text shows instead).
   ========================================================== */
const center = document.querySelector('.hero-center');
const h1 = center && center.querySelector('.wordmark');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (center && h1 && !reduce && 'getContext' in document.createElement('canvas')) init();

function init() {
  const cvs = document.createElement('canvas');
  cvs.className = 'wm-canvas';
  cvs.setAttribute('aria-hidden', 'true');
  center.prepend(cvs);
  const ctx = cvs.getContext('2d');

  // point colour (#0a0a0a) packed for a 32-bit pixel buffer
  const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  const RGB = 10;
  const pack = a => (LE ? ((a << 24) | (RGB << 16) | (RGB << 8) | RGB) : ((RGB << 24) | (RGB << 16) | (RGB << 8) | a)) >>> 0;

  let img = null, buf = null, W = 0, H = 0, dpr = 1, P = [], running = false, built = false, t0 = performance.now();
  const mouse = { x: -9999, y: -9999, active: false };

  /* ---------- sample the h1 glyphs into target points ---------- */
  function sample() {
    const r = center.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    dpr = Math.min(devicePixelRatio || 1, 2);
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
    cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
    img = ctx.createImageData(cvs.width, cvs.height);
    buf = new Uint32Array(img.data.buffer);

    // draw each character of the real h1 at its exact position
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const o = off.getContext('2d');
    o.fillStyle = '#000';
    const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const cs = getComputedStyle(node.parentElement);
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      o.textBaseline = 'alphabetic';
      const m = o.measureText('H');
      const asc = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * .97;
      for (let i = 0; i < node.length; i++) {
        const range = document.createRange();
        range.setStart(node, i); range.setEnd(node, i + 1);
        const cr = range.getBoundingClientRect();
        if (!cr.width) continue;
        o.fillText(node.data[i], cr.left - r.left, cr.top - r.top + asc);
      }
    }

    // pick points on a fine grid inside the glyphs
    const fs = parseFloat(getComputedStyle(h1).fontSize);
    const max = innerWidth < 700 ? 11000 : 32000;
    const data = o.getImageData(0, 0, W, H).data;
    let step = Math.max(1.1, fs / 150), targets = [];
    for (let k = 0; k < 4; k++) {
      targets = [];
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
        const jx = x + Math.random() * step, jy = y + Math.random() * step;
        if (data[((jy | 0) * W + (jx | 0)) * 4 + 3] > 128) targets.push([jx, jy]);
      }
      if (targets.length <= max) break;
      step *= Math.sqrt(targets.length / max);
    }

    // keep current particles where possible (smooth resize), add the rest
    const box = h1.getBoundingClientRect();
    const bx = box.left - r.left, by = box.top - r.top, bw = box.width, bh = box.height;
    const old = P;
    P = targets.map(([hx, hy], i) => {
      const p = (old[i] && old[i].home) ? old[i] : {
        x: bx + Math.random() * bw, y: by + bh / 2 + (Math.random() - .5) * bh * 2.4, vx: 0, vy: 0
      };
      p.hx = hx; p.hy = hy; p.home = true;
      p.a = .82 + Math.random() * .18; p.s = Math.random() < .2 ? 1.5 : 1.1;
      p.ph = Math.random() * Math.PI * 2;
      return p;
    });
    // light "dust" around the word, like the reference cloud
    const dust = Math.round(P.length * .06);
    for (let i = 0; i < dust; i++) {
      const cx = bx + Math.random() * bw, cy = by + bh / 2 + (Math.random() - .5) * bh * 1.9;
      P.push({ x: cx, y: cy, vx: 0, vy: 0, hx: cx, hy: cy, home: false, a: .12 + Math.random() * .3, s: 1, ph: Math.random() * 6.28 });
    }
    P.forEach(p => { p.col = pack((p.a * 255) | 0); });
    built = true;
  }

  /* ---------- animation ---------- */
  function frame(now) {
    if (!running) return;
    const t = (now - t0) / 1000;

    const R = Math.max(70, Math.min(160, W * .09)), R2 = R * R;
    const gather = Math.min(1, t / 2.2);              // intro: points fly in over ~2s
    const k = .012 + .05 * gather, damp = .86;

    for (const p of P) {
      if (p.home) {
        p.vx += (p.hx - p.x) * k; p.vy += (p.hy - p.y) * k;
        p.vx += Math.sin(t * 1.3 + p.ph) * .04; p.vy += Math.cos(t * 1.1 + p.ph) * .04;
      } else {
        p.vx += Math.sin(t * .4 + p.ph) * .02 + (p.hx - p.x) * .0015;
        p.vy += Math.cos(t * .35 + p.ph * 1.3) * .02 + (p.hy - p.y) * .0015;
      }
      if (mouse.active) {                              // mouse "splash"
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > .01) {
          const d = Math.sqrt(d2), f = (1 - d / R) * 3.2;
          p.vx += dx / d * f; p.vy += dy / d * f;
        }
      }
      p.vx *= damp; p.vy *= damp; p.x += p.vx; p.y += p.vy;
    }

    // draw points straight into a pixel buffer (fast for tens of thousands of points)
    buf.fill(0);
    const CW = cvs.width, CH = cvs.height;
    for (const p of P) {
      const sz = Math.max(1, Math.round(p.s * dpr)), x0 = (p.x * dpr) | 0, y0 = (p.y * dpr) | 0;
      if (x0 < 0 || y0 < 0 || x0 + sz > CW || y0 + sz > CH) continue;
      for (let yy = 0; yy < sz; yy++) {
        const row = (y0 + yy) * CW + x0;
        for (let xx = 0; xx < sz; xx++) buf[row + xx] = p.col;
      }
    }
    ctx.putImageData(img, 0, 0);

    requestAnimationFrame(frame);
  }

  const start = () => { if (!running && built) { running = true; requestAnimationFrame(frame); } };
  const stop = () => { running = false; };

  // pause when the hero is off-screen
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(center);

  // mouse / touch
  const hero = center.closest('.hero-card') || center;
  const setPt = e => {
    const r = cvs.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
  };
  hero.addEventListener('pointermove', setPt, { passive: true });
  hero.addEventListener('pointerdown', setPt, { passive: true });
  hero.addEventListener('pointerleave', () => { mouse.active = false; });
  addEventListener('touchend', () => { mouse.active = false; }, { passive: true });

  // build after fonts load, rebuild on resize
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { sample(); start(); }, 150); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    sample();
    center.classList.add('wm-on');
    start();
    // replay the "gather" intro once the preloader has gone
    const root = document.documentElement;
    const go = () => {
      t0 = performance.now(); sample();
      P.forEach(p => { if (p.home) { p.x += (Math.random() - .5) * W * .5; p.y += (Math.random() - .5) * H * .8; } });
    };
    if (!root.classList.contains('is-loading')) return;
    const mo = new MutationObserver(() => {
      if (!root.classList.contains('is-loading')) { mo.disconnect(); setTimeout(go, 400); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  });
}
