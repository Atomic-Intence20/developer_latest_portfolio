/* Pointer-based dragging with a tap/click threshold. */
(function (App) {
  'use strict';

  if (!App) return;

  /**
   * Make an element draggable.
   * Moving less than 6px counts as a click and calls onClick.
   */
  function draggable(element, onClick) {
    if (!element) return;

    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let deltaX = 0;
    let deltaY = 0;
    let dragging = false;
    let moved = 0;

    element.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;

      dragging = true;
      moved = 0;
      deltaX = 0;
      deltaY = 0;
      startX = event.clientX;
      startY = event.clientY;

      try {
        element.setPointerCapture(event.pointerId);
      } catch (error) {
        /* Ignore pointer-capture errors (for example, synthetic events). */
      }

      element.classList.add('is-moving');
    });

    element.addEventListener('pointermove', (event) => {
      if (!dragging) return;

      deltaX = event.clientX - startX;
      deltaY = event.clientY - startY;
      moved = Math.max(moved, Math.hypot(deltaX, deltaY));

      element.style.setProperty('--dx', `${offsetX + deltaX}px`);
      element.style.setProperty('--dy', `${offsetY + deltaY}px`);
    });

    const endDrag = () => {
      if (!dragging) return;

      dragging = false;
      offsetX += deltaX;
      offsetY += deltaY;

      window.setTimeout(() => element.classList.remove('is-moving'), 300);

      if (moved < 6 && onClick) onClick();
    };

    element.addEventListener('pointerup', endDrag);
    element.addEventListener('pointercancel', endDrag);
  }

  App.draggable = draggable;
})(window.Portfolio);
