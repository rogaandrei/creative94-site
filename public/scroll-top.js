/* Always start at the top on refresh / reload (kept as a file so the
   Content-Security-Policy can forbid inline scripts). */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
window.scrollTo(0, 0);
addEventListener('pageshow', () => window.scrollTo(0, 0));
