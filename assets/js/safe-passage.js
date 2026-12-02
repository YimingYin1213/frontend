(function () {
  const body = document.body;
  const isSafePassage = body.classList.contains('safe-passage-site');
  const themePicker = document.getElementById('safe-passage-theme');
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
  if (themePicker) {
    themePicker.value = selectedTheme;
    themePicker.addEventListener('change', () => {
      body.dataset.theme = themePicker.value;
      try { localStorage.setItem('safePassageTheme', themePicker.value); } catch (_) { /* Storage may be disabled. */ }
    });
  }

  const hoverDropdowns = document.querySelectorAll('.safe-passage-nav-dropdown');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hoverDropdowns.forEach(dropdown => {
      let closeTimer;
      dropdown.querySelector('summary')?.addEventListener('click', event => {
        if (event.detail > 0) event.preventDefault();
      });
      dropdown.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        window.clearTimeout(closeTimer);
        hoverDropdowns.forEach(other => {
          if (other !== dropdown) other.removeAttribute('open');
        });
        dropdown.setAttribute('open', '');
      });
      dropdown.addEventListener('pointerleave', event => {
        if (event.pointerType === 'touch') return;
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => dropdown.removeAttribute('open'), 130);
      });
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
