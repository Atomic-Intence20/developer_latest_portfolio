/* Projects: drag posters around, tap or press Enter/Space to flip. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $$, draggable } = App;

  $$('.poster').forEach((poster) => {
    const flip = () => {
      const flipped = poster.classList.toggle('is-flipped');

      poster.setAttribute('aria-expanded', String(flipped));
    };

    draggable(poster, flip);

    poster.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      event.preventDefault();
      flip();
    });
  });
})(window.Portfolio);
