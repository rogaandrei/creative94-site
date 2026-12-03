/* PREVIEW ONLY — panel to switch interaction groups on/off */
const root = document.documentElement;
const GROUPS = [
  ['cursor', 'Cursor personalizat', 'Cerc care urmărește mouse-ul, „View” peste proiecte'],
  ['scroll', 'Animații la scroll', 'Text cuvânt cu cuvânt, cifre, carduri pe rând, parallax'],
  ['hover', 'Efecte la hover', 'Butoane magnetice, meniu care se rostogolește, carduri care se ridică'],
  ['nav', 'Meniu inteligent', 'Se ascunde la scroll în jos, bară de progres']
];
const IS_LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if (IS_LOCAL) {
GROUPS.forEach(([k]) => root.classList.add('fx-' + k));
const panel = document.createElement('aside');
panel.className = 'fx-panel';
panel.innerHTML = `
  <button class="fx-head" aria-expanded="true"><b>Previzualizare interacțiuni</b><i></i></button>
  <div class="fx-body">
    ${GROUPS.map(([k, t, d]) => `<label><input type="checkbox" data-fx="${k}" checked><span class="fx-sw"></span><span><b>${t}</b><small>${d}</small></span></label>`).join('')}
    <p>Bifează / debifează și testează pe pagină. Spune-mi ce păstrezi.</p>
  </div>`;
document.body.appendChild(panel);
if (innerWidth < 700) { panel.classList.add('collapsed'); panel.querySelector('.fx-head').setAttribute('aria-expanded', 'false'); }
panel.querySelector('.fx-head').onclick = () => {
  const c = panel.classList.toggle('collapsed');
  panel.querySelector('.fx-head').setAttribute('aria-expanded', !c);
};
panel.addEventListener('change', async e => {
  const k = e.target.dataset.fx; if (!k) return;
  root.classList.toggle('fx-' + k, e.target.checked);
  const m = await import('./interactions.js'); m.resetFx();
});
const css = document.createElement('style');
css.textContent = `
.fx-panel{position:fixed;left:16px;bottom:16px;z-index:80;width:300px;background:#fff;color:#0a0a0a;border-radius:16px;box-shadow:0 20px 50px -20px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.06);font-size:13px;overflow:hidden}
.fx-head{width:100%;display:flex;justify-content:space-between;align-items:center;padding:14px 16px;font-size:14px;cursor:pointer}
.fx-head i{width:10px;height:10px;border-right:2px solid #0a0a0a;border-bottom:2px solid #0a0a0a;transform:rotate(45deg);transition:transform .3s}
.fx-panel.collapsed .fx-head i{transform:rotate(-135deg)}
.fx-panel.collapsed .fx-body{display:none}
.fx-body{padding:0 16px 14px;display:flex;flex-direction:column;gap:12px}
.fx-body label{display:flex;gap:12px;align-items:flex-start;cursor:pointer}
.fx-body input{position:absolute;opacity:0;pointer-events:none}
.fx-sw{flex:none;width:36px;height:20px;border-radius:99px;background:#d9d9d9;position:relative;margin-top:2px;transition:background .25s}
.fx-sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .25s}
.fx-body input:checked+.fx-sw{background:#0a0a0a}
.fx-body input:checked+.fx-sw::after{transform:translateX(16px)}
.fx-body input:focus-visible+.fx-sw{outline:2px solid #0a0a0a;outline-offset:2px}
.fx-body b{display:block;font-weight:600}
.fx-body small{display:block;color:rgba(10,10,10,.55);line-height:1.35;margin-top:2px}
.fx-body p{color:rgba(10,10,10,.55);border-top:1px solid rgba(0,0,0,.08);padding-top:10px;line-height:1.35}
@media (max-width:700px){.fx-panel{left:8px;right:8px;bottom:8px;width:auto}}
`;
document.head.appendChild(css);
}
