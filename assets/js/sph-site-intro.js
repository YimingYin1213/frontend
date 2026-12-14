(() => {
  const body = document.body;
  const intro = document.querySelector('.home-site-intro');
  if (!intro) return;

  const sessionKey = 'safePassageHomeIntroPlayed';
  let alreadyPlayed = false;
  try {
    alreadyPlayed = sessionStorage.getItem(sessionKey) === 'true';
    if (!alreadyPlayed) sessionStorage.setItem(sessionKey, 'true');
  } catch (error) {
    console.error('Could not persist the Safe Passage intro state for this tab.', error);
  }

  if (alreadyPlayed) {
    intro.remove();
    body.classList.add('intro-finished', 'intro-already-played');
    return;
  }

  const image = intro.querySelector('img');
  const skipButton = intro.querySelector('.home-site-intro__skip');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let finished = false;
  let timer;

  body.classList.add('intro-running');

  const finish = (immediately = false) => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);

    const revealPage = () => {
      intro.remove();
      body.classList.remove('intro-running');
      body.classList.add('intro-finished', 'intro-already-played');
    };

    if (immediately) {
      revealPage();
      return;
    }

    intro.classList.add('is-leaving');
    window.setTimeout(revealPage, 650);
  };

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) finish(true);
  });

  if (reducedMotion) {
    finish(true);
    return;
  }

  const finishAfterPlayback = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(finish, 5000);
  };

  skipButton.addEventListener('click', () => finish());
  timer = window.setTimeout(finish, 7000);
  image.addEventListener('load', finishAfterPlayback, { once: true });
  image.addEventListener('error', () => {
    console.error('The Safe Passage San Diego introduction failed to load.');
    finish();
  }, { once: true });

  if (image.complete) {
    if (image.naturalWidth > 0) finishAfterPlayback();
    else {
      console.error('The Safe Passage San Diego introduction failed to load.');
      finish();
    }
  }
})();
