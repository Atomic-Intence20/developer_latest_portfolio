/* Hero: generated stars and the day → dusk → night scroll sequence. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $, clamp, ease } = App;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- Star field ---------- */
  const stars = $('#stars');

  if (stars) {
    for (let i = 0; i < 120; i += 1) {
      const star = document.createElementNS(SVG_NS, 'circle');

      star.setAttribute('cx', (Math.random() * 1440).toFixed(1));
      star.setAttribute('cy', (Math.random() * 640).toFixed(1));
      star.setAttribute('r', (0.5 + Math.random() * 1.6).toFixed(2));
      star.setAttribute('opacity', (0.4 + Math.random() * 0.6).toFixed(2));
      star.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;

      stars.appendChild(star);
    }
  }

  /* ---------- Sky progress, hero copy, solid nav ---------- */
  const sky = $('#top');
  const nav = $('#nav');
  const dayCopy = $('.hero-copy--day');
  const nightCopy = $('.hero-copy--night');

  if (!sky || !nav || !dayCopy || !nightCopy) return;

  let nightCopyActive = false;

  const update = () => {
    const scrollable = Math.max(sky.offsetHeight - window.innerHeight, 1);
    const progress = clamp(window.scrollY / scrollable);

    const night = ease(clamp((progress - 0.35) / 0.25));
    const dusk = Math.max(0, 1 - Math.abs(progress - 0.5) * 5);

    sky.style.setProperty('--p', progress.toFixed(4));
    sky.style.setProperty('--night-o', night.toFixed(3));
    sky.style.setProperty('--dusk-o', dusk.toFixed(3));
    sky.style.setProperty('--stars-o', night.toFixed(3));
    sky.style.setProperty('--day-copy', (1 - ease(clamp((progress - 0.25) / 0.2))).toFixed(3));
    sky.style.setProperty('--night-copy', ease(clamp((progress - 0.5) / 0.2)).toFixed(3));

    nav.classList.toggle('nav--solid', window.scrollY > window.innerHeight * 0.8);

    const showNightCopy = night > 0.5;

    if (showNightCopy !== nightCopyActive) {
      nightCopyActive = showNightCopy;

      dayCopy.toggleAttribute('inert', showNightCopy);
      nightCopy.toggleAttribute('inert', !showNightCopy);
      dayCopy.setAttribute('aria-hidden', String(showNightCopy));
      nightCopy.setAttribute('aria-hidden', String(!showNightCopy));
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})(window.Portfolio);
