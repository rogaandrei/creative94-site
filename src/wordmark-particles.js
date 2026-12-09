/* ==========================================================
   HERO WORDMARK — particle effect (inspired by gather.be-of-dao.com)
   The real <h1> stays in the page (SEO / screen readers) and sets the
   size + position; the canvas redraws it as a dense cloud of points:
   - intro: points fly in and gather into the letters
   - continuous: points keep peeling off the letters (mostly on the right),
     drift away like smoke and re-form; a soft wave sweeps the word every
     few seconds; the letters shimmer slightly
   - mouse / touch: points scatter around the pointer and re-form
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

  /* ---- tuning ---- */
  const MOBILE = innerWidth < 700;
  const MAX_POINTS = MOBILE ? 42000 : 125000;   // density of the letters
  const STREAM_RATE = .0011;                    // share of points that peel off per frame
  const STREAM_LIFE = [1.8, 3.6];               // seconds a peeled point drifts before re-forming
  const WAVE_EVERY = 7;                         // seconds between sweeps

  // point colour (#0a0a0a) packed for a 32-bit pixel buffer
  const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  const C = 10;
  const pack = a => (LE ? ((a << 24) | (C << 16) | (C << 8) | C) : ((C << 24) | (C << 16) | (C << 8) | a)) >>> 0;
  const ALPHA = Array.from({ length: 256 }, (_, a) => pack(a));

  let img = null, buf = null, W = 0, H = 0, dpr = 1, P = [], running = false, built = false;
  let t0 = performance.now(), last = t0, box = { x: 0, y: 0, w: 1, h: 1 };
  const mouse = { x: -9999, y: -9999, active: false };

  /* ---------- sample the h1 glyphs into target points ---------- */
  function sample() {
    const r = center.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    dpr = 1; // 1 point = 1 CSS pixel (crisp 2x2 on retina via image-rendering), keeps it dense + fast
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
    cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
    img = ctx.createImageData(cvs.width, cvs.height);
    buf = new Uint32Array(img.data.buffer);

    // render the h1 glyphs (each character at its real position) at device resolution
    const off = document.createElement('canvas');
    off.width = cvs.width; off.height = cvs.height;
    const o = off.getContext('2d');
    o.scale(dpr, dpr);
    o.fillStyle = '#000';
    const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const cs = getComputedStyle(node.parentElement);
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      o.textBaseline = 'alphabetic';
      const asc = o.measureText('H').fontBoundingBoxAscent || parseFloat(cs.fontSize) * .97;
      for (let i = 0; i < node.length; i++) {
        const range = document.createRange();
        range.setStart(node, i); range.setEnd(node, i + 1);
        const cr = range.getBoundingClientRect();
        if (cr.width) o.fillText(node.data[i], cr.left - r.left, cr.top - r.top + asc);
      }
    }

    // pick points on a fine jittered grid inside the glyphs
    const data = o.getImageData(0, 0, off.width, off.height).data, OW = off.width;
    const fs = parseFloat(getComputedStyle(h1).fontSize);
    let step = Math.max(.5, fs / 380), targets = [];
    for (let k = 0; k < 5; k++) {
      targets = [];
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
        const jx = x + Math.random() * step, jy = y + Math.random() * step;
        if (data[(((jy * dpr) | 0) * OW + ((jx * dpr) | 0)) * 4 + 3] > 140) targets.push(jx, jy);
      }
      if (targets.length / 2 <= MAX_POINTS) break;
      step *= Math.sqrt(targets.length / 2 / MAX_POINTS);
    }

    const b = h1.getBoundingClientRect();
    box = { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
    const n = targets.length / 2, old = P;
    P = new Array(n);
    for (let i = 0; i < n; i++) {
      const hx = targets[i * 2], hy = targets[i * 2 + 1];
      const p = old[i] && old[i].home ? old[i] : {
        x: box.x + Math.random() * box.w, y: box.y + box.h / 2 + (Math.random() - .5) * box.h * 2.4,
        vx: 0, vy: 0, free: 0, life: 0, fade: 1
      };
      p.hx = hx; p.hy = hy; p.home = true;
      p.a = 215 + ((Math.random() * 40) | 0);
      p.ph = Math.random() * 6.283;
      p.u = (hx - box.x) / box.w;                // 0 = left of the word, 1 = right
      P[i] = p;
    }
    // a little floating dust around the word
    const dust = Math.round(n * .025);
    for (let i = 0; i < dust; i++) {
      const cx = box.x + Math.random() * box.w * 1.15, cy = box.y + box.h / 2 + (Math.random() - .5) * box.h * 1.8;
      P.push({ x: cx, y: cy, vx: 0, vy: 0, hx: cx, hy: cy, home: false, a: 30 + ((Math.random() * 70) | 0), ph: Math.random() * 6.28, free: 0, fade: 1, u: 0 });
    }
    built = true;
  }

  /* ---------- animation ---------- */
  function frame(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    const R = Math.max(70, Math.min(170, W * .09)), R2 = R * R;
    const gather = Math.min(1, t / 2.2);
    const k = .012 + .05 * gather, damp = .86;

    // sweep wave position (left → right), every WAVE_EVERY seconds
    const wp = ((t % WAVE_EVERY) / 1.6);                    // 0..1 while sweeping
    const waveX = wp <= 1 ? box.x - box.w * .1 + wp * box.w * 1.2 : -1e9, waveW = box.w * .06;

    const streamOn = gather >= 1;
    for (const p of P) {
      if (p.home) {
        if (p.free > 0) {
          // peeled-off point: drift right like smoke, then re-form
          p.free -= dt;
          p.vx += .09 + Math.sin(p.y * .03 + t * 1.7) * .05;
          p.vy += Math.sin(p.x * .025 + t * 1.3 + p.ph) * .07 - .006;
          p.vx *= .965; p.vy *= .965;
          p.fade = Math.max(0, Math.min(1, p.free / .9));
          if (p.free <= 0) { p.x = p.hx + (Math.random() - .5) * 6; p.y = p.hy + (Math.random() - .5) * 6; p.vx = p.vy = 0; p.fade = 0; }
        } else {
          p.vx += (p.hx - p.x) * k; p.vy += (p.hy - p.y) * k;
          p.vx += Math.sin(t * 1.4 + p.ph) * .035; p.vy += Math.cos(t * 1.15 + p.ph) * .035;
          if (p.fade < 1) p.fade = Math.min(1, p.fade + dt * 1.6);
          // continuous erosion, stronger on the right side of the word
          if (streamOn && Math.random() < STREAM_RATE * (.15 + 1.6 * p.u * p.u)) {
            p.free = STREAM_LIFE[0] + Math.random() * (STREAM_LIFE[1] - STREAM_LIFE[0]);
            p.vx += .6 + Math.random() * 1.2; p.vy += (Math.random() - .5) * .8;
          }
          // sweep wave: a soft push as the band passes
          const wd = p.hx - waveX;
          if (wd > -waveW && wd < waveW) { const f = 1 - Math.abs(wd) / waveW; p.vy += Math.sin(p.ph) * f * .9; p.vx += f * .5; }
          p.vx *= damp; p.vy *= damp;
        }
      } else {
        p.vx += Math.sin(t * .4 + p.ph) * .02 + (p.hx - p.x) * .0015;
        p.vy += Math.cos(t * .35 + p.ph * 1.3) * .02 + (p.hy - p.y) * .0015;
        p.vx *= damp; p.vy *= damp;
      }
      if (mouse.active) {                                    // mouse "splash"
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > .01) { const d = Math.sqrt(d2), f = (1 - d / R) * 3.2; p.vx += dx / d * f; p.vy += dy / d * f; }
      }
      p.x += p.vx; p.y += p.vy;
    }

    // draw: 1 device pixel per point, straight into a pixel buffer
    buf.fill(0);
    const CW = cvs.width, CH = cvs.height;
    for (const p of P) {
      const x = (p.x * dpr) | 0, y = (p.y * dpr) | 0;
      if (x < 0 || y < 0 || x >= CW || y >= CH) continue;
      const a = p.fade < 1 ? (p.a * p.fade) | 0 : p.a;
      if (a < 4) continue;
      buf[y * CW + x] = ALPHA[a];
    }
    ctx.putImageData(img, 0, 0);

    requestAnimationFrame(frame);
  }

  const start = () => { if (!running && built) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  const stop = () => { running = false; };

  // pause when the hero is off-screen or the tab is hidden
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(center);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  // mouse / touch
  const hero = center.closest('.hero-card') || center;
  const setPt = e => { const r = cvs.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true; };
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
      P.forEach(p => { if (p.home) { p.free = 0; p.fade = 1; p.x += (Math.random() - .5) * W * .5; p.y += (Math.random() - .5) * H * .8; } });
    };
    if (!root.classList.contains('is-loading')) return;
    const mo = new MutationObserver(() => {
      if (!root.classList.contains('is-loading')) { mo.disconnect(); setTimeout(go, 400); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  });
}
