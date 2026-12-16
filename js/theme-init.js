/* Apply the saved color theme before first paint to avoid a flash. */
(function () {
  'use strict';

  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.dataset.theme = saved;
    }
  } catch (error) {
    /* localStorage can be unavailable (private mode, file protocol, etc.). */
  }
})();
