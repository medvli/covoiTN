/* Script natif autonome : fonctionne aussi en ouvrant index.html directement. */
(() => {
  const button = document.getElementById('theme');
  if (!button) return;
  const root = document.documentElement;
  const announce = document.getElementById('announcer');
  const saved = (() => { try { return localStorage.getItem('covoittn-theme'); } catch { return null; } })();
  const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  function apply(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Activer le mode clair' : 'Activer le mode sombre');
    button.textContent = dark ? '☀' : '☾';
  }
  apply(saved === 'dark' || (saved !== 'light' && preferred));
  button.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    apply(dark);
    try { localStorage.setItem('covoittn-theme', dark ? 'dark' : 'light'); } catch {}
    if (announce) announce.textContent = dark ? 'Mode sombre activé' : 'Mode clair activé';
  });
})();
