/*
 * Safe Passage homepage fireworks
 *
 * Tune the palette and pace in _config.yml under safe_passage.fireworks.
 * This module only owns the decorative canvas; it does not change page flow.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('safePassageFireworks');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const panel = canvas.closest('.fireworks-section');
  const context = canvas.getContext('2d', { alpha: true });
  if (!panel || !context) return;

  const parseNumber = (name, fallback, minimum) => {
    const value = Number(canvas.dataset[name]);
    return Number.isFinite(value) ? Math.max(minimum, value) : fallback;
  };
  const palette = (canvas.dataset.colors || '#b990ff,#ffffff,#7b45d6,#eadcff')
    .split(',')
    .map(color => color.trim())
    .filter(Boolean);
  const settings = {
    launchInterval: parseNumber('launchInterval', 1400, 450),
    burstParticles: Math.min(140, parseNumber('burstParticles', 72, 24)),
    maxParticles: Math.min(700, parseNumber('maxParticles', 360, 100)),
    colors: palette.length ? palette : ['#b990ff', '#ffffff', '#7b45d6', '#eadcff']
  };
  const whiteSpark = settings.colors.find(color => color.toLowerCase() === '#fff' || color.toLowerCase() === '#ffffff') || '#ffffff';

  const rockets = [];
  const particles = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let frameId = 0;
  let nextLaunchAt = 0;
  let isVisible = true;

  const random = (min, max) => min + Math.random() * (max - min);
  const pick = items => items[Math.floor(Math.random() * items.length)];

  function resizeCanvas() {
    const bounds = panel.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    rockets.length = 0;
    particles.length = 0;
  }

  function launchFirework() {
    const lane = Math.random() < 0.5 ? 'left' : 'right';
    const startX = lane === 'left' ? random(width * 0.06, width * 0.27) : random(width * 0.73, width * 0.94);
    const targetX = Math.max(width * 0.08, Math.min(width * 0.92, startX + random(-width * 0.08, width * 0.08)));
    const targetY = random(height * 0.13, height * 0.63);
    const startY = height + 10;
    const duration = random(680, 1050);

    rockets.push({
      x: startX,
      y: startY,
      previousX: startX,
      previousY: startY,
      targetX,
      targetY,
      startX,
      startY,
      duration,
      elapsed: 0,
      color: pick(settings.colors)
    });
  }

  function burst(rocket) {
    const styles = ['ring', 'dahlia', 'spiral', 'willow'];
    const style = pick(styles);
    const count = settings.burstParticles + Math.floor(random(-10, 15));
    const rotation = random(0, Math.PI * 2);

    for (let index = 0; index < count; index += 1) {
      const angle = rotation + (Math.PI * 2 * index) / count;
      const speed = random(0.85, style === 'willow' ? 2.8 : 4.2);
      const selectedColor = Math.random() < 0.27 ? whiteSpark : pick(settings.colors);
      const drift = style === 'spiral' ? random(-0.34, 0.34) : 0;
      const velocityAngle = angle + drift;
      const isGlitter = Math.random() < 0.19;
      particles.push({
        x: rocket.x,
        y: rocket.y,
        previousX: rocket.x,
        previousY: rocket.y,
        vx: Math.cos(velocityAngle) * speed,
        vy: Math.sin(velocityAngle) * speed,
        gravity: style === 'willow' ? 0.052 : 0.034,
        drag: style === 'willow' ? 0.986 : 0.978,
        color: selectedColor,
        life: random(680, style === 'willow' ? 1720 : 1380),
        maxLife: 0,
        radius: isGlitter ? random(1.5, 2.7) : random(1.15, 2.1),
        glitter: isGlitter,
        style
      });
      particles[particles.length - 1].maxLife = particles[particles.length - 1].life;
    }

    // A few bright pinpricks give every shell a crisp, layered finish.
    for (let index = 0; index < 7; index += 1) {
      const angle = rotation + random(0, Math.PI * 2);
      const speed = random(0.4, 1.25);
      particles.push({
        x: rocket.x,
        y: rocket.y,
        previousX: rocket.x,
        previousY: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.012,
        drag: 0.99,
        color: whiteSpark,
        life: random(260, 480),
        maxLife: 480,
        radius: random(1, 2),
        glitter: true,
        style: 'spark'
      });
    }

    if (particles.length > settings.maxParticles) {
      particles.splice(0, particles.length - settings.maxParticles);
    }
  }

  function drawRocket(rocket, delta) {
    rocket.elapsed += delta;
    const progress = Math.min(1, rocket.elapsed / rocket.duration);
    const eased = 1 - ((1 - progress) * (1 - progress));
    rocket.previousX = rocket.x;
    rocket.previousY = rocket.y;
    rocket.x = rocket.startX + (rocket.targetX - rocket.startX) * eased;
    rocket.y = rocket.startY + (rocket.targetY - rocket.startY) * eased;

    context.beginPath();
    context.moveTo(rocket.previousX, rocket.previousY);
    context.lineTo(rocket.x, rocket.y);
    context.strokeStyle = rocket.color;
    context.globalAlpha = 0.94;
    context.lineWidth = 2;
    context.shadowBlur = 14;
    context.shadowColor = rocket.color;
    context.stroke();

    if (progress >= 1) {
      burst(rocket);
      return false;
    }
    return true;
  }

  function drawParticle(particle, delta) {
    particle.previousX = particle.x;
    particle.previousY = particle.y;
    particle.vx *= particle.drag;
    particle.vy = particle.vy * particle.drag + particle.gravity * delta;
    particle.x += particle.vx * delta * 0.06;
    particle.y += particle.vy * delta * 0.06;
    particle.life -= delta;

    const fade = Math.max(0, particle.life / particle.maxLife);
    const twinkle = particle.glitter ? 0.72 + Math.sin(performance.now() / 38 + particle.x) * 0.28 : 1;
    const alpha = Math.max(0, Math.min(1, fade * twinkle));

    context.beginPath();
    context.moveTo(particle.previousX, particle.previousY);
    context.lineTo(particle.x, particle.y);
    context.strokeStyle = particle.color;
    context.globalAlpha = alpha;
    context.lineWidth = particle.glitter ? 1.3 : 1.7;
    context.shadowBlur = particle.glitter ? 10 : 7;
    context.shadowColor = particle.color;
    context.stroke();

    if (particle.glitter && alpha > 0.55) {
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius * 0.55, 0, Math.PI * 2);
      context.fillStyle = whiteSpark;
      context.globalAlpha = alpha * 0.9;
      context.fill();
    }
    return particle.life > 0;
  }

  function animate(now) {
    frameId = 0;
    if (!isVisible || document.hidden) return;

    context.clearRect(0, 0, width, height);
    const delta = Math.min(34, now - (animate.previousTime || now));
    animate.previousTime = now;

    if (now >= nextLaunchAt) {
      launchFirework();
      nextLaunchAt = now + settings.launchInterval * random(0.72, 1.22);
    }

    for (let index = rockets.length - 1; index >= 0; index -= 1) {
      if (!drawRocket(rockets[index], delta)) rockets.splice(index, 1);
    }
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      if (!drawParticle(particles[index], delta)) particles.splice(index, 1);
    }
    context.globalAlpha = 1;
    context.shadowBlur = 0;
    frameId = window.requestAnimationFrame(animate);
  }

  function updateVisibility() {
    const shouldAnimate = isVisible && !document.hidden;
    if (shouldAnimate && !frameId) {
      nextLaunchAt = performance.now() + 120;
      frameId = window.requestAnimationFrame(animate);
    } else if (!shouldAnimate && frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      context.clearRect(0, 0, width, height);
    }
  }

  resizeCanvas();
  if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(panel);
  else window.addEventListener('resize', resizeCanvas, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      isVisible = entries.some(entry => entry.isIntersecting);
      updateVisibility();
    }).observe(panel);
  }
  document.addEventListener('visibilitychange', updateVisibility);
  updateVisibility();
}());
