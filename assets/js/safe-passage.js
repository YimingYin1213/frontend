(function () {
  const body = document.body;
  const isSafePassage = body.classList.contains('safe-passage-site');
  const themeToggle = document.getElementById('safe-passage-theme-toggle');
  let selectedTheme = 'purple';
  if (isSafePassage) {
    try {
      selectedTheme = localStorage.getItem('safePassageTheme') || 'light';
    } catch (_) {
      selectedTheme = 'light';
    }
    if (selectedTheme !== 'light' && selectedTheme !== 'midnight') selectedTheme = 'light';
  }
  body.dataset.theme = selectedTheme;
  if (themeToggle) {
    const updateThemeToggle = () => {
      const isMidnight = selectedTheme === 'midnight';
      const nextTheme = isMidnight ? 'light' : 'dark';
      themeToggle.setAttribute('aria-pressed', String(isMidnight));
      themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
      themeToggle.title = `Switch to ${nextTheme} theme`;
    };
    updateThemeToggle();
    themeToggle.addEventListener('click', () => {
      selectedTheme = selectedTheme === 'midnight' ? 'light' : 'midnight';
      body.dataset.theme = selectedTheme;
      updateThemeToggle();
      try { localStorage.setItem('safePassageTheme', selectedTheme); } catch (_) { /* Storage may be disabled. */ }
    });
  }
  const eventCards = document.querySelectorAll('.event-card');
  if (eventCards.length) body.classList.add('events-ready');
  if ('IntersectionObserver' in window) {
    const eventObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    eventCards.forEach(card => eventObserver.observe(card));
  } else {
    eventCards.forEach(card => card.classList.add('is-visible'));
  }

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
