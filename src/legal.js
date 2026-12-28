/* Legal pages: RO/EN toggle sharing the main site's saved language. */
const root = document.documentElement;
function setLang(l) {
  root.lang = l;
  document.querySelectorAll('[data-lang-block]').forEach(b => b.hidden = b.dataset.langBlock !== l);
  document.querySelectorAll('[data-t-en]').forEach(a => a.textContent = a.dataset['t' + (l === 'ro' ? 'Ro' : 'En')]);
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  const h = document.querySelector(`[data-lang-block="${l}"] h1`);
  if (h) document.title = h.textContent + ' — Creative94® Studio';
  try { localStorage.setItem('c94-lang', l); } catch (e) {}
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let saved = null; try { saved = localStorage.getItem('c94-lang'); } catch (e) {}
setLang(saved || ((navigator.language || '').toLowerCase().startsWith('ro') ? 'ro' : 'en'));
