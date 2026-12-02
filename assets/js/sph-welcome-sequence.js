(() => {
  const body = document.body;
  const welcome = document.querySelector('.welcome-sequence');
  if (!welcome || !body.classList.contains('safe-passage-simulation')) return;

  const header = document.querySelector('.safe-passage-landing .site-header');
  const headerLogo = header?.querySelector('#landing-brand-mark');
  const headerName = header?.querySelector('.safe-passage-brand-name');
  const brandStage = welcome.querySelector('.welcome-brand');
  const logoCanvas = welcome.querySelector('.welcome-logo');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.scrollY > 0) window.scrollTo(0, 0);
  body.classList.add('intro-running');
  let completed = false;
  let activeFrameRequest = 0;
  let bannerPlaced = false;

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function loadSprite(canvas, columns, rows) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const source = document.createElement('canvas');
        source.width = image.naturalWidth;
        source.height = image.naturalHeight;
        source.getContext('2d').drawImage(image, 0, 0);
        resolve({
          source,
          columns,
          rows,
          frameWidth: source.width / columns,
          frameHeight: source.height / rows,
        });
      };
      image.onerror = reject;
      image.src = canvas.dataset.sprite;
    });
  }

  function drawFrame(canvas, sprite, frameIndex) {
    const frame = Math.max(0, Math.min(frameIndex, sprite.columns * sprite.rows - 1));
    const sx = (frame % sprite.columns) * sprite.frameWidth;
    const sy = Math.floor(frame / sprite.columns) * sprite.frameHeight;
    canvas.width = sprite.frameWidth;
    canvas.height = sprite.frameHeight;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      sprite.source,
      sx, sy, sprite.frameWidth, sprite.frameHeight,
      0, 0, sprite.frameWidth, sprite.frameHeight
    );
  }

  function playFrames(canvas, sprite, frameDelay, lastFrame) {
    return new Promise((resolve) => {
      let frame = 0;
      let lastTick = 0;
      drawFrame(canvas, sprite, frame);

      const tick = (now) => {
        if (completed) return resolve();
        if (!lastTick) lastTick = now;
        if (now - lastTick >= frameDelay) {
          const advance = Math.floor((now - lastTick) / frameDelay);
          lastTick += advance * frameDelay;
          frame = Math.min(lastFrame, frame + advance);
          drawFrame(canvas, sprite, frame);
          if (frame >= lastFrame) return resolve();
        }
        activeFrameRequest = window.requestAnimationFrame(tick);
      };

      activeFrameRequest = window.requestAnimationFrame(tick);
    });
  }

  function placeBrandOnIntroStage() {
    if (!header || !headerLogo || !headerName) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mobile = width <= 760;
    const logoSize = mobile ? Math.min(width * 0.52, 220) : Math.min(width * 0.34, 270);
    const nameWidth = Math.min(width - 32, 330);
    header.style.height = `${height}px`;
    headerLogo.style.left = `${(width - logoSize) / 2}px`;
    headerLogo.style.top = `${(height - logoSize) / 2}px`;
    headerLogo.style.width = `${logoSize}px`;
    headerLogo.style.height = `${logoSize}px`;

    headerName.style.left = `${(width - nameWidth) / 2}px`;
    headerName.style.top = `${height / 2 + (mobile ? Math.min(width * 0.27, 114) : Math.min(width * 0.18, 145))}px`;
    headerName.style.width = `${nameWidth}px`;
    const introNameSize = mobile
      ? clamp(width * 0.06, 24, 32)
      : clamp(width * 0.03, 25, 38);
    headerName.style.setProperty('--brand-title-size', `${introNameSize}px`);
    headerName.style.setProperty('--brand-subtitle-size', `${mobile ? clamp(width * 0.06, 24, 32) : clamp(width * 0.03, 25, 38) * 0.8}px`);
    headerName.style.opacity = '0';
    header.classList.remove('is-compact');
  }

  function placeBrandOnBanner() {
    if (!header || !headerLogo || !headerName) return;
    const width = window.innerWidth;
    header.style.height = '88px';
    headerLogo.style.left = '22px';
    headerLogo.style.top = '16px';
    headerLogo.style.width = '54px';
    headerLogo.style.height = '54px';
    headerName.style.left = '88px';
    headerName.style.top = '17px';
    headerName.style.width = `${Math.max(0, Math.min(170, width - 110))}px`;
    headerName.style.setProperty('--brand-title-size', '19px');
    headerName.style.setProperty('--brand-subtitle-size', '15px');
    headerName.style.opacity = '1';
    header.classList.add('is-compact');
    bannerPlaced = true;
  }

  function revealPage() {
    if (completed) return;
    completed = true;
    window.cancelAnimationFrame(activeFrameRequest);
    placeBrandOnIntroStage();
    welcome.classList.add('is-leaving');
    body.classList.add('intro-finished');
    window.setTimeout(() => {
      welcome.hidden = true;
      placeBrandOnBanner();
      body.classList.remove('intro-running');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, reducedMotion ? 0 : 650);
  }

  window.addEventListener('scroll', () => {
    body.classList.toggle('has-scrolled', window.scrollY > 120);
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (bannerPlaced) placeBrandOnBanner();
    else if (completed) placeBrandOnIntroStage();
  }, { passive: true });

  loadSprite(logoCanvas, 6, 4).then(async (logo) => {
    if (completed) return;
    if (reducedMotion) {
      revealPage();
      return;
    }

    brandStage.classList.add('is-visible');
    await playFrames(logoCanvas, logo, 58, logo.columns * logo.rows - 1);
    if (completed) return;
    brandStage.classList.add('has-name');
    await wait(950);
    revealPage();
  }).catch((error) => {
    console.error('Welcome logo could not load:', error);
    revealPage();
  });
})();
