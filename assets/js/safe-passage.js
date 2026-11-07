(function () {
  const storageKey = 'safePassageTheme';
  const body = document.body;
  const themePicker = document.getElementById('safePassageTheme');
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(storageKey); } catch (_) { /* storage can be unavailable in private browsing */ }

  function applyTheme(theme) {
    const selected = theme === 'midnight' ? 'midnight' : 'purple';
    body.dataset.theme = selected;
    if (themePicker) themePicker.value = selected;
    try { localStorage.setItem(storageKey, selected); } catch (_) { /* keep the current page theme for this visit */ }
  }

  applyTheme(savedTheme || 'purple');
  themePicker?.addEventListener('change', () => applyTheme(themePicker.value));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  body.classList.add('safe-passage-enter');
  requestAnimationFrame(() => body.classList.add('safe-passage-entered'));

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== location.origin || destination.pathname === location.pathname && destination.hash) return;
    if (link.target || link.hasAttribute('download')) return;
    event.preventDefault();
    body.classList.add('safe-passage-leave');
    window.setTimeout(() => { window.location.href = destination.href; }, 180);
  });
}());
