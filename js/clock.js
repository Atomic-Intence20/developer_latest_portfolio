/* Contact: live local clock. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $ } = App;
  const clock = $('#clock');

  if (!clock) return;

  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
  };

  tick();
  window.setInterval(tick, 1000);
})(window.Portfolio);
