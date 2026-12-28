/* Scroll-driven hero.
 * The hero is a tall section with a sticky card inside. Scroll progress (0 → 1)
 * scrubs the "Creation" zoom-out video, rendered through the dither engine,
 * and fades the creative94 wordmark out during the first part of the scroll. */
import { renderDitherTextFrame } from './dither-engine.js';

const section = document.querySelector('.hero-scroll');
const canvas = section?.querySelector('.hero-dither');
const center = section?.querySelector('.hero-center');

const CONFIG = {
  viewportWidth: 1920, viewportHeight: 1080,
  text: 'CREATIVE94', typeStyle: 'Print', cellSize: 28, ditherPixelSize: 2,
  threshold: 0.810001, gamma: 1, ditherStyle: 'Bayer 8x8', colorMode: 'Mono',
  foreground: '#0b0b0c', background: '#f4f2ed', splitMode: 'Dither only', invert: 'off',
  glow: 0, backgroundRemoval: 0, softness: 0, grainAmount: 1, screenInset: 0, screenLevels: 2,
  blackHold: 0, highlightCeiling: 1, shadowFloor: 0, levelFrom: 'Whole frame', autoLevel: 0.0100001,
  starFlare: 0, midtone: '#516a88', highKeyLevel: 'auto', highKeyGamma: 'auto', highKeyFrom: 'Light frame',
  cutoutGround: 0, fixedFrame: true, sourceFit: 'cover'
};

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = t => t * t * (3 - 2 * t);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (section && canvas) {
  const sampler = document.createElement('canvas');
  const video = document.createElement('video');
  video.muted = true; video.playsInline = true; video.preload = 'auto'; video.crossOrigin = 'anonymous';
  video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
  video.src = canvas.dataset.src;

  let ready = false, seeking = false, wantTime = 0, shownTime = -1, smooth = 0, dirty = true, visible = true;

  const progress = () => {
    const r = section.getBoundingClientRect();
    const run = section.offsetHeight - innerHeight;
    return run > 0 ? clamp(-r.top / run) : 0;
  };

  const draw = () => {
    if (!ready) return;
    try {
      renderDitherTextFrame(canvas, video, CONFIG, {
        width: canvas.clientWidth, height: canvas.clientHeight,
        pixelRatio: Math.min(devicePixelRatio || 1, 2), sampler, preview: true
      });
      canvas.classList.add('on');
    } catch (e) { /* keep the plain background */ }
    shownTime = video.currentTime; dirty = false;
  };

  const seek = () => {
    if (!ready || seeking) return;
    if (Math.abs(video.currentTime - wantTime) < 1 / 60) { if (dirty || shownTime !== video.currentTime) draw(); return; }
    seeking = true; video.currentTime = wantTime;
  };
  video.addEventListener('seeked', () => { seeking = false; draw(); seek(); });
  video.addEventListener('loadeddata', () => { ready = true; dirty = true; seek(); draw(); }, { once: true });
  video.load();

  new ResizeObserver(() => { dirty = true; draw(); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(section);

  const tick = () => {
    const p = reduced ? 0 : progress();
    smooth += (p - smooth) * .18;
    if (Math.abs(p - smooth) < .0005) smooth = p;

    // wordmark: gone by ~28% of the scroll
    if (center) {
      const f = ease(clamp(smooth / .28));
      center.style.opacity = (1 - f).toFixed(3);
      center.style.transform = `translateY(${(-f * 40).toFixed(1)}px) scale(${(1 + f * .08).toFixed(3)})`;
      center.style.filter = f > .001 ? `blur(${(f * 14).toFixed(1)}px)` : '';
      center.style.visibility = f >= .999 ? 'hidden' : '';
    }
    section.style.setProperty('--hp', smooth.toFixed(4));

    if (visible && ready) {
      // the clip opens on ~2s of white; start just before the hands come in
      const d = video.duration || 10, t0 = 2;
      wantTime = Math.min(d - .05, t0 + ease(smooth) * (d - t0));
      seek();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
