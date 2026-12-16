/* About: flip the developer ID card, draggable stack chips, and scroll-reveal bio text. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $, $$, clamp, draggable } = App;

  /* ---------- ID card flip ---------- */
  const card = $('#idcard');

  if (card) {
    const flip = () => card.classList.toggle('is-flipped');

    card.addEventListener('click', flip);
    card.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      event.preventDefault();
      flip();
    });
  }

  /* ---------- Draggable tech chips ---------- */
  $$('.chip-drag').forEach((chip) => draggable(chip));

  /* ---------- Scroll-linked word-by-word reveal ---------- */
  const bio = $('#aboutScrollText');

  if (bio) {
    const words = bio.textContent.trim().split(/\s+/);
    bio.textContent = '';

    const spans = words.map((word, idx) => {
      const span = document.createElement('span');
      span.className = 'scroll-word';
      span.textContent = word;
      bio.appendChild(span);
      if (idx < words.length - 1) bio.appendChild(document.createTextNode(' '));
      return span;
    });

    const updateWords = () => {
      const rect = bio.getBoundingClientRect();
      const startY = window.innerHeight * 0.88;
      const endY = window.innerHeight * 0.28;
      const progress = clamp((startY - rect.top) / Math.max(startY - endY, 1));
      const total = spans.length;

      for (let i = 0; i < total; i += 1) {
        const wordStart = (i / total) * 0.82;
        const t = clamp((progress - wordStart) / 0.18);
        spans[i].style.opacity = (0.14 + t * 0.86).toFixed(3);
        spans[i].style.transform = `translateY(${((1 - t) * 6).toFixed(2)}px)`;
      }
    };

    window.addEventListener('scroll', updateWords, { passive: true });
    window.addEventListener('resize', updateWords);
    updateWords();
  }
})(window.Portfolio);
