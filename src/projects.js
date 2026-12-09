/* ==========================================================
   PROJECT CASE STUDIES — shown in a modal over the page
   Images & texts come from Nicu's Dribbble (dribbble.com/zanikdesign).
   Images live in /public/img/projects/. A project without `cover`
   shows a grayscale placeholder (`art`).
   Text fields per language: industry, scope[], intro,
   challenge (shown as "Challenge") or focus (shown as "Approach"), approach.
   Empty fields are simply not shown.
   ========================================================== */
export const PROJECTS = {
  freedom: {
    name: 'Freedom.ai',
    cover: '/img/projects/freedom-cover.jpg',
    gallery: ['/img/projects/freedom-1.jpg', '/img/projects/freedom-2.jpg', '/img/projects/freedom-3.jpg'],
    galleryFull: true,
    url: 'https://dribbble.com/shots/27577105-Freedom-ai-Brand-Identity-Visual-System', urlType: 'dribbble',
    en: {
      industry: 'Artificial intelligence · Community',
      scope: ['Brand identity', 'Website', 'Dashboard UI'],
      intro: 'Freedom.ai is a bold identity for an applied AI community — a brand system, a website and an AI insights dashboard built around one modular geometric mark.',
      focus: 'A digital-first identity that feels intelligent, confident and built for progress.',
      approach: 'The logo is built from modular geometric shapes forming an abstract “F”, suggesting connection and forward movement. Deep charcoal meets electric lime green, vivid purple and cool white, with PP Montreal for a clean, contemporary voice. The website turns the identity into a conversion-focused experience, while the dashboard transforms complex business signals into clear, actionable insights on web and mobile.'
    },
    ro: {
      industry: 'Inteligență artificială · Comunitate',
      scope: ['Identitate de brand', 'Website', 'UI dashboard'],
      intro: 'Freedom.ai este o identitate îndrăzneață pentru o comunitate de AI aplicat — un sistem de brand, un website și un dashboard de insight-uri AI construite în jurul unui singur simbol geometric modular.',
      focus: 'O identitate gândită digital, care transmite inteligență, încredere și progres.',
      approach: 'Logo-ul e construit din forme geometrice modulare care compun un „F” abstract, sugerând conexiune și mișcare înainte. Griul cărbune se întâlnește cu verdele lime electric, mov intens și alb rece, iar PP Montreal aduce o voce curată și contemporană. Website-ul transformă identitatea într-o experiență orientată spre conversie, iar dashboard-ul face din semnalele complexe de business insight-uri clare, pe web și mobil.'
    }
  },
  dayrise: {
    name: 'Dayrise',
    cover: '/img/projects/dayrise-cover.jpg',
    gallery: [],
    url: 'https://dribbble.com/shots/27768074-Dayrise-Brand-Identity-Digital-Experience', urlType: 'dribbble',
    en: {
      industry: 'Creator economy',
      scope: ['Brand identity', 'Digital experience'],
      intro: 'Dayrise is a creator-focused brand built to bring creators and brands together under one roof.',
      focus: 'A brand experience that feels human, modern and built around the people behind the content.',
      approach: 'The visual direction combines a warm lifestyle aesthetic with a clean, contemporary digital system — expressive photography, soft gradients, minimal typography and a distinctive brand mark. The identity feels premium yet approachable and stays flexible across social media, web, mobile, merchandise and campaign content.'
    },
    ro: {
      industry: 'Creator economy',
      scope: ['Identitate de brand', 'Experiență digitală'],
      intro: 'Dayrise este un brand dedicat creatorilor, construit ca să aducă împreună creatori și branduri sub același acoperiș.',
      focus: 'O experiență de brand umană, modernă, construită în jurul oamenilor din spatele conținutului.',
      approach: 'Direcția vizuală îmbină o estetică lifestyle caldă cu un sistem digital curat și contemporan — fotografie expresivă, degradeuri fine, tipografie minimală și un simbol de brand distinctiv. Identitatea e premium, dar accesibilă, și rămâne flexibilă pe social media, web, mobil, merchandise și campanii.'
    }
  },
  navix: {
    name: 'Navix',
    logo: null, logoH: 0,
    art: ['art-4', 'art-3', 'art-2'],
    // Images & text from Dribbble: https://dribbble.com/shots/27236287
    cover: '/img/projects/navix-cover.jpg',
    gallery: ['/img/projects/navix-1.jpg', '/img/projects/navix-2.jpg'],
    galleryFull: true, // show gallery images full width, at their natural ratio
    url: 'https://dribbble.com/shots/27236287-Navix-Transport-Management-SaaS-Landing-Page', urlType: 'dribbble',
    en: {
      industry: 'Logistics · SaaS',
      scope: ['Landing page', 'UI design'],
      intro: 'A full landing page for Navix, a Transport Management Software tailored for European shippers. A dark navy palette with vibrant blue accents creates a professional, trustworthy feel for a B2B logistics platform.',
      challenge: 'Logistics managers are tired of juggling spreadsheets, emails and disconnected tools.',
      approach: 'The hero leads with a bold headline and floating UI cards with real shipment data — offer status, delivery confirmations and invoice amounts — giving an instant product preview. A bento-style grid then breaks down the core capabilities: carrier network, live delivery tracking, transport volume analytics, collaborative order data and real-time KPI dashboards.'
    },
    ro: {
      industry: 'Logistică · SaaS',
      scope: ['Landing page', 'Design UI'],
      intro: 'Un landing page complet pentru Navix, un Transport Management Software creat pentru expeditorii din Europa. Paleta bleumarin închis, cu accente de albastru intens, transmite profesionalism și încredere pentru o platformă de logistică B2B.',
      challenge: 'Managerii de logistică s-au săturat să jongleze între tabele, emailuri și unelte care nu comunică între ele.',
      approach: 'Hero-ul pornește cu un titlu puternic și carduri UI plutitoare cu date reale de transport — statusul ofertei, confirmări de livrare și sume facturate — oferind o previzualizare imediată a produsului. Apoi, o grilă bento prezintă funcționalitățile principale: rețeaua de transportatori, urmărirea livrărilor în timp real, analiza volumelor, datele comune ale comenzilor și dashboard-uri KPI în timp real.'
    }
  },
  lume: {
    name: 'Lume.ai',
    cover: '/img/projects/lume-cover.jpg',
    gallery: ['/img/projects/lume-1.jpg', '/img/projects/lume-2.jpg', '/img/projects/lume-3.jpg'],
    galleryFull: true,
    url: 'https://dribbble.com/shots/26597891-Lume-ai-Concept-of-AI-Automation-Platform-Branding', urlType: 'dribbble',
    en: {
      industry: 'AI · Automation SaaS',
      scope: ['Brand identity', 'Visual system', 'Concept'],
      intro: 'A brand identity concept for Lume.ai, an AI-powered automation platform that helps businesses turn repetitive processes into seamless workflows.',
      focus: 'Bringing clarity to complexity — an identity built around the idea of “flow”.',
      approach: 'A dynamic, gradient-driven symbol inspired by movement and transformation, a clean minimalist wordmark, and visual guidelines and grids that emphasise structure and balance. App icon and interface previews show how the system scales across digital interfaces, marketing touchpoints and product environments.'
    },
    ro: {
      industry: 'AI · SaaS de automatizare',
      scope: ['Identitate de brand', 'Sistem vizual', 'Concept'],
      intro: 'Un concept de identitate de brand pentru Lume.ai, o platformă de automatizare cu AI care ajută companiile să transforme procesele repetitive în fluxuri de lucru fără întreruperi.',
      focus: 'Claritate în complexitate — o identitate construită în jurul ideii de „flow”.',
      approach: 'Un simbol dinamic, bazat pe degradeuri, inspirat de mișcare și transformare, un wordmark curat și minimalist, plus reguli vizuale și grile care pun accent pe structură și echilibru. Iconița de aplicație și previzualizările de interfață arată cum sistemul se adaptează în interfețe digitale, marketing și produs.'
    }
  },
  emma: {
    name: 'Emma',
    // Images: Figma "Zaporojan Nicu - Proiecte" → pages "[SAAS] EMMA - Dashboard" / "Website" + Dribbble (website page)
    cover: '/img/projects/emma-cover.jpg',
    gallery: ['/img/projects/emma-2.jpg', '/img/projects/emma-1.jpg', '/img/projects/emma-3.jpg', '/img/projects/emma-4.jpg', '/img/projects/emma-5.jpg', '/img/projects/emma-6.jpg'],
    galleryFull: true,
    url: 'https://dribbble.com/shots/26816340-Emma-Website-Clean-Cybersecurity-SaaS-UI-and-Dashboard-Experie', urlType: 'dribbble',
    en: {
      industry: 'IT infrastructure monitoring · SaaS',
      scope: ['Branding', 'Website', 'Dashboard UI', 'Mobile & tablet'],
      intro: 'Emma is a SaaS platform for simple, secure IT infrastructure and network monitoring — giving IT teams a complete view of their hybrid infrastructure, no matter how complex. The project covers the brand, the marketing website and the product dashboard.',
      focus: 'Communicating trust and product sophistication in cybersecurity — without feeling cold.',
      approach: 'A shield-shaped “e” mark and a dark interface with glowing blue accents set the tone. The dashboard covers device monitoring, latency and availability, users, roles, tenants, events and alerts, with responsive views for tablet and mobile. The website — platform overview, main modules, use cases, pricing and FAQ, on desktop and mobile — keeps the same calm, structured language: rounded shapes, quiet blue tones, subtle gradients and generous spacing, designed to support, not overwhelm.'
    },
    ro: {
      industry: 'Monitorizare infrastructură IT · SaaS',
      scope: ['Branding', 'Website', 'UI dashboard', 'Mobil & tabletă'],
      intro: 'Emma este o platformă SaaS pentru monitorizarea simplă și sigură a infrastructurii IT și a rețelei — oferă echipelor IT o imagine completă asupra infrastructurii hibride, oricât de complexă ar fi. Proiectul include brandul, website-ul de prezentare și dashboard-ul produsului.',
      focus: 'Încredere și produs sofisticat în securitate cibernetică — fără o senzație rece.',
      approach: 'Simbolul „e” în formă de scut și interfața întunecată cu accente albastre luminoase dau tonul. Dashboard-ul acoperă monitorizarea dispozitivelor, latența și disponibilitatea, utilizatorii, rolurile, tenanții, evenimentele și alertele, cu variante pentru tabletă și mobil. Website-ul — prezentarea platformei, modulele principale, cazuri de utilizare, prețuri și FAQ, pe desktop și mobil — păstrează același limbaj calm și structurat: forme rotunjite, tonuri de albastru liniștite, degradeuri subtile și spațiere generoasă, gândit să ajute, nu să copleșească.'
    }
  },
  evidra: {
    name: 'Evidra',
    // Images from Figma: "Zaporojan Nicu - Proiecte" → page "[SAAS] EVIDRA"
    cover: '/img/projects/evidra-cover.jpg',
    gallery: ['/img/projects/evidra-1.jpg', '/img/projects/evidra-2.jpg', '/img/projects/evidra-3.jpg'],
    galleryFull: true,
    url: null,
    en: {
      industry: 'SaaS',
      scope: ['Brand identity', 'Landing page', 'Dashboard UI'],
      intro: 'Evidra is a SaaS brand built around a geometric shield mark and a clean, uppercase wordmark. The project covers the brand identity, a landing page and dashboard UI explorations.'
    },
    ro: {
      industry: 'SaaS',
      scope: ['Identitate de brand', 'Landing page', 'UI dashboard'],
      intro: 'Evidra este un brand SaaS construit în jurul unui simbol geometric în formă de scut și al unui wordmark curat, cu majuscule. Proiectul include identitatea de brand, un landing page și explorări de UI pentru dashboard.'
    }
  }
};

const L = {
  en: { intro: 'Introduction', client: 'Client', industry: 'Industry', scope: 'Scope of work', challenge: 'Challenge', focus: 'Approach', live: 'Visit website', dribbble: 'View on Dribbble', next: 'Next project', close: 'Close' },
  ro: { intro: 'Introducere', client: 'Client', industry: 'Industrie', scope: 'Servicii', challenge: 'Provocare', focus: 'Abordare', live: 'Vezi site-ul', dribbble: 'Vezi pe Dribbble', next: 'Proiectul următor', close: 'Închide' }
};

const ORDER = Object.keys(PROJECTS);
const pm = document.getElementById('pm');
const body = document.getElementById('pm-body');
const panel = pm.querySelector('.pm-panel');
let current = null, lastFocus = null, closeTimer = 0;

const lang = () => (document.documentElement.lang === 'ro' ? 'ro' : 'en');

function visual(p, i, cls) {
  const src = i === 0 ? p.cover : (p.gallery || [])[i - 1];
  if (src) return `<div class="pm-media has-img ${cls}"><img class="proj-img" src="${src}" alt="${p.name}" loading="lazy"></div>`;
  const art = p.art || ['art-1', 'art-2', 'art-3'];
  const bg = `<div class="art ${art[i % art.length]}"></div>`;
  const mark = i === 0 ? (p.logo ? `<img class="proj-logo" src="${p.logo}" alt="${p.name}" style="--h:${p.logoH}px">` : `<span class="proj-word">${p.name}</span>`) : '';
  return `<div class="pm-media grain ${cls}">${bg}${mark}</div>`;
}

function render(id) {
  const p = PROJECTS[id], l = lang(), t = p[l], k = L[l];
  const next = ORDER[(ORDER.indexOf(id) + 1) % ORDER.length], np = PROJECTS[next];
  const gallery = p.cover ? (p.gallery || []) : (p.gallery && p.gallery.length ? p.gallery : []);
  current = id;
  pm.querySelector('.pm-close').setAttribute('aria-label', k.close);
  body.innerHTML = `
    <h2 class="pm-title" id="pm-title">${p.name}.</h2>
    <div class="pm-grid">
      <span class="eyebrow">${k.intro}</span>
      <p class="pm-intro">${t.intro}</p>
    </div>
    <dl class="pm-meta">
      <div><dt>${k.client}</dt><dd>${p.name}</dd></div>
      ${t.industry ? `<div><dt>${k.industry}</dt><dd>${t.industry}</dd></div>` : ''}
      ${t.scope && t.scope.length ? `<div><dt>${k.scope}</dt><dd>${t.scope.map(s => `<span>/ ${s}</span>`).join('')}</dd></div>` : ''}
    </dl>
    ${visual(p, 0, 'pm-cover')}
    ${(t.challenge || t.focus || t.approach) ? `<div class="pm-grid pm-challenge">
      <span class="eyebrow">${t.challenge ? k.challenge : k.focus}</span>
      <div>
        ${(t.challenge || t.focus) ? `<p class="pm-lead">${t.challenge || t.focus}</p>` : ''}
        ${t.approach ? `<p class="pm-text">${t.approach}</p>` : ''}
        ${p.url && p.urlType !== 'dribbble' ? `<a class="pill" href="${p.url}" target="_blank" rel="noopener"><span>${k.live}</span><i></i></a>` : ''}
      </div>
    </div>` : '<div class="pm-spacer"></div>'}
    ${gallery.length ? `<div class="pm-gallery${p.galleryFull ? ' full' : ''}">${gallery.map((_, i) => visual(p, i + 1, '')).join('')}</div>` : ''}
    <button class="pm-next" data-next="${next}">
      <span class="small">${k.next}</span>
      <span class="pm-next-name">${np.name}.</span>
      <span class="pm-next-arrow" aria-hidden="true">→</span>
    </button>`;
  panel.scrollTop = 0;
}

function open(id) {
  lastFocus = document.activeElement;
  clearTimeout(closeTimer);                       // reopening during the close animation
  render(id);
  pm.hidden = false;
  panel.scrollTop = 0;                            // always start from the top of the case study
  document.documentElement.classList.add('pm-lock');
  requestAnimationFrame(() => requestAnimationFrame(() => pm.classList.add('open')));
  panel.focus({ preventScroll: true });
}

function close() {
  if (pm.hidden) return;
  pm.classList.remove('open');
  document.documentElement.classList.remove('pm-lock');
  const done = () => { pm.hidden = true; current = null; panel.scrollTop = 0; body.innerHTML = ''; };
  matchMedia('(prefers-reduced-motion: reduce)').matches ? done() : (closeTimer = setTimeout(done, 550));
  if (lastFocus) {
    // give focus back to the card (keyboard users) but without drawing the focus ring after closing
    const el = lastFocus;
    el.classList.add('no-ring');
    el.focus({ preventScroll: true });
    el.addEventListener('blur', () => el.classList.remove('no-ring'), { once: true });
  }
}

document.addEventListener('click', e => {
  const card = e.target.closest('[data-project]');
  if (card) { e.preventDefault(); open(card.dataset.project); return; }
  if (e.target.closest('[data-pm-close]')) { close(); return; }
  const nx = e.target.closest('[data-next]');
  if (nx) render(nx.dataset.next);
});

document.addEventListener('keydown', e => {
  if (pm.hidden) return;
  if (e.key === 'Escape') { close(); return; }
  if (e.key === 'Tab') { // keep focus inside the modal
    const f = [...panel.querySelectorAll('button, a[href]')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

addEventListener('c94:lang', () => { if (current) render(current); });
