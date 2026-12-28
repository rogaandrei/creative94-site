/* ==========================================================
   INTERACTIONS — hover & scroll effects
   Each group can be switched on/off with a class on <html>:
     fx-scroll  word highlight, counters, staggered cards, parallax
     fx-hover   magnetic buttons, rolling nav text, lifting cards
     fx-nav     hide-on-scroll nav + scroll progress bar
   All effects are skipped with prefers-reduced-motion.
   ========================================================== */
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const on = k => root.classList.contains('fx-' + k) && !reduce;
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- 2. SCROLL: word highlight ---------- */
const WORD_TARGETS = '.why .statement, .approach .main .lead, .talk-lead';
function splitWords(el) {
  if (el.dataset.split === el.innerHTML.length + '') return;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
    });
  };
  walk(el);
  el.dataset.split = el.innerHTML.length + '';
}
const splitAll = () => $$(WORD_TARGETS).forEach(splitWords);

/* ---------- 2. SCROLL: counters ---------- */
const counters = $$('.stat .n, .tm-big').map(el => {
  const txt = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null;
  const m = txt && txt.textContent.match(/^(\d+)(.*)$/);
  return m ? { el, txt, to: +m[1], pad: m[1].length, suffix: m[2], done: false } : null;
}).filter(Boolean);
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const c = counters.find(c => c.el === e.target); countIO.unobserve(e.target);
  if (!c || !on('scroll')) return;
  const t0 = performance.now(), dur = 1400;
  const tick = t => {
    const p = clamp((t - t0) / dur), v = Math.round(c.to * (1 - Math.pow(1 - p, 3)));
    c.txt.textContent = String(v).padStart(c.pad, '0') + c.suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: .6 });
counters.forEach(c => countIO.observe(c.el));

/* ---------- 2. SCROLL: staggered cards ---------- */
const STAGGER = ['.client-grid', '.tm-list', '.svc-list', '.faq-r'];
function prepStagger() {
  STAGGER.forEach(sel => $$(sel).forEach(g => [...g.children].forEach((ch, i) => {
    ch.classList.add('st'); ch.style.setProperty('--d', (i % 6) * 70 + 'ms');
  })));
}
const stIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('st-in'); stIO.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
const watchStagger = () => $$('.st:not(.st-in)').forEach(el => stIO.observe(el));

/* ---------- 3. HOVER: rolling nav text ---------- */
function rollNav() {
  $$('.nav-links a').forEach(a => {
    const t = a.querySelector('[data-i18n]') || a;
    const txt = t.textContent.trim();
    if (t.querySelector('.roll') && t.dataset.rolled === txt) return;
    t.innerHTML = `<span class="roll"><span>${txt}</span><span aria-hidden="true">${txt}</span></span>`;
    t.dataset.rolled = txt;
  });
}

/* ---------- 3. HOVER: magnetic buttons ---------- */
const MAGNETIC = '.pill, .svc-start, .tm-btn, .form button, .pm-close, .svc-btn .pl';
document.addEventListener('pointermove', e => {
  if (!on('hover') || !finePointer) return;
  $$(MAGNETIC).forEach(b => {
    const r = b.getBoundingClientRect(); if (!r.width) return;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.hypot(dx, dy), reach = Math.max(r.width, r.height) * .9;
    if (dist < reach) { const k = (1 - dist / reach) * .35; b.style.transform = `translate(${dx * k}px, ${dy * k}px)`; b.dataset.mag = 1; }
    else if (b.dataset.mag) { b.style.transform = ''; delete b.dataset.mag; }
  });
}, { passive: true });

/* ---------- 4. NAV: hide on scroll + progress ---------- */
const nav = document.querySelector('.nav');
const bar = document.createElement('div'); bar.className = 'scroll-bar'; nav.appendChild(bar);
let lastY = scrollY;

/* ---------- main loop ---------- */
const hero = document.querySelector('.hero-card'), wordmark = document.querySelector('.hero-scroll') ? null : (document.querySelector('.hero-center') || document.querySelector('.wordmark')), heroVid = document.querySelector('.hero-video');
function frame() {
  const vh = innerHeight, y = scrollY;

  // scroll effects
  if (on('scroll')) {
    $$('.w').forEach(w => {
      const r = w.getBoundingClientRect();
      w.style.opacity = (.18 + .82 * clamp((vh * .82 - r.top) / (vh * .35))).toFixed(3);
    });
    $$('.proj-img').forEach(img => {
      const r = img.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.setProperty('--py', (p * -7).toFixed(2) + '%');
    });
    if (hero) {
      const p = clamp(y / (vh * .9));
      wordmark && (wordmark.style.transform = `translateY(${p * -40}px)`, wordmark.style.opacity = 1 - p * .6);
      heroVid && (heroVid.style.transform = `scale(${1 + p * .12})`);
    }
  }

  // nav
  if (on('nav')) {
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const down = y > lastY + 2, up = y < lastY - 2;
    if (y < 160 || root.classList.contains('pm-lock')) nav.classList.remove('nav-hide');
    else if (down) nav.classList.add('nav-hide');
    else if (up) nav.classList.remove('nav-hide');
  } else nav.classList.remove('nav-hide');
  lastY = y;

  requestAnimationFrame(frame);
}

/* reset inline styles when a group is switched off */
export function resetFx() {
  if (!on('scroll')) {
    $$('.w').forEach(w => w.style.opacity = '');
    $$('.proj-img').forEach(i => i.style.removeProperty('--py'));
    wordmark && (wordmark.style.transform = '', wordmark.style.opacity = '');
    heroVid && (heroVid.style.transform = '');
    counters.forEach(c => c.txt.textContent = String(c.to).padStart(c.pad, '0') + c.suffix);
  }
  if (!on('hover')) $$(MAGNETIC).forEach(b => { b.style.transform = ''; delete b.dataset.mag; });
}

function refresh() { splitAll(); rollNav(); prepStagger(); watchStagger(); }
addEventListener('c94:lang', () => requestAnimationFrame(refresh));
if (!reduce) { refresh(); requestAnimationFrame(frame); }
