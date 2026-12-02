/* ==========================================================
   TESTIMONIALS — "Experiences." section (layout like Fabrica)
   ⚠ PLACEHOLDERS: replace name / company / photo / quote with real
   client testimonials before publishing. Add as many as you like:
   the cards are laid out 3 per row on desktop, 1 per row on mobile.
   photo: optional path, e.g. '/img/testimonials/ana.jpg'
   ========================================================== */
export const TESTIMONIALS = [
  {
    name: 'Client Name', company: 'Company · Role', photo: null,
    en: 'Placeholder testimonial — replace this with a real quote from a client about working with Creative94.',
    ro: 'Testimonial provizoriu — înlocuiește-l cu un citat real de la un client despre colaborarea cu Creative94.'
  },
  {
    name: 'Client Name', company: 'Company · Role', photo: null,
    en: 'Placeholder testimonial — a short, specific quote works best: what you built together and what changed.',
    ro: 'Testimonial provizoriu — un citat scurt și concret funcționează cel mai bine: ce ați construit împreună și ce s-a schimbat.'
  },
  {
    name: 'Client Name', company: 'Company · Role', photo: null,
    en: 'Placeholder testimonial — add the client’s name, role and company so the quote feels credible.',
    ro: 'Testimonial provizoriu — adaugă numele, rolul și compania clientului, ca citatul să fie credibil.'
  }
];

const stars = '<span class="tm-stars" aria-hidden="true">★★★★★</span>';
const initials = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

function person(t) {
  const av = t.photo ? `<img src="${t.photo}" alt="">` : `<span>${initials(t.name)}</span>`;
  return `<div class="tm-card tm-person"><div class="tm-avatar">${av}</div><div><b>${t.name}</b><small>${t.company}</small></div></div>`;
}
function quote(t, lang) {
  return `<blockquote class="tm-card tm-quote">
      <div class="tm-quote-top">${stars}<i class="tm-plus" aria-hidden="true"></i></div>
      <p>${t[lang] || t.en}</p>
    </blockquote>`;
}

export function renderTestimonials(lang) {
  const el = document.getElementById('tm-list');
  if (!el) return;
  // Fabrica pattern: columns alternate (person on top / quote on top)
  el.innerHTML = TESTIMONIALS.map((t, i) =>
    `<figure class="tm-col ${i % 2 ? 'tm-flip' : ''}">${person(t)}${quote(t, lang)}</figure>`
  ).join('');
}
