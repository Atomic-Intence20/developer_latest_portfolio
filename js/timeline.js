/* Experience: fill the timeline rail as the section scrolls. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $, clamp } = App;
  const timeline = $('#timeline');

  if (!timeline) return;

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const progress = clamp((window.innerHeight * 0.6 - rect.top) / rect.height);

    timeline.style.setProperty('--tp', progress.toFixed(3));
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})(window.Portfolio);
