/* Reveal elements smoothly as they enter and fade out as they leave the viewport. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $$ } = App;
  const elements = $$('.reveal');

  document.documentElement.classList.add('reveal-ready');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;

      if (entry.isIntersecting) {
        el.classList.add('in');
        el.classList.remove('out-top');
      } else {
        el.classList.remove('in');
        el.classList.toggle('out-top', entry.boundingClientRect.top < 0);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '-5% 0px -5% 0px'
  });

  elements.forEach((element) => observer.observe(element));
})(window.Portfolio);
