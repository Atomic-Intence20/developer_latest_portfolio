/* Now: generate the placeholder contribution heatmap. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $ } = App;
  const grid = $('#ghGrid');
  const totalLabel = $('#ghTotal');

  if (!grid) return;

  const fragment = document.createDocumentFragment();
  let total = 0;

  for (let i = 0; i < 53 * 7; i += 1) {
    const level = Math.random() < 0.25 ? 0 : Math.floor(Math.random() * 5);
    const cell = document.createElement('span');

    cell.className = 'gh-cell' + (level ? ` gh-l${level}` : '');
    total += level * 3;
    fragment.appendChild(cell);
  }

  grid.appendChild(fragment);

  if (totalLabel) totalLabel.textContent = String(total);
})(window.Portfolio);
