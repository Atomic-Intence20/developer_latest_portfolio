/* Light/dark theme toggle, persisted in localStorage. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $ } = App;
  const toggle = $('#themeToggle');

  if (!toggle) return;

  const isDark = () => document.documentElement.dataset.theme === 'dark';

  const syncButton = () => {
    toggle.setAttribute('aria-pressed', String(isDark()));
  };

  syncButton();

  toggle.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';

    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem('theme', next);
    } catch (error) {
      /* Ignore storage errors. */
    }

    syncButton();
  });
})(window.Portfolio);
