/* Floating helper robot: drag it anywhere, tap it to make it talk. */
(function (App) {
  'use strict';

  if (!App) return;

  const { $, clamp } = App;
  const robot = $('#robot');

  if (!robot) return;

  const MARGIN = 24;
  const getSize = () => robot.offsetWidth || 90;

  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;
  let dragging = false;
  let moved = 0;

  const place = () => {
    robot.style.setProperty('--robot-x', `${x}px`);
    robot.style.setProperty('--robot-y', `${y}px`);
  };

  const bounds = () => ({
    maxX: Math.max(window.innerWidth - getSize(), 0),
    maxY: Math.max(window.innerHeight - getSize(), 0),
  });

  const resetPosition = () => {
    const { maxX, maxY } = bounds();

    x = Math.max(maxX - MARGIN, 0);
    y = Math.max(maxY - MARGIN, 0);

    place();
  };

  resetPosition();

  robot.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;

    dragging = true;
    moved = 0;
    startX = event.clientX;
    startY = event.clientY;
    originX = x;
    originY = y;

    try {
      robot.setPointerCapture(event.pointerId);
    } catch (error) {
      /* Ignore pointer-capture errors. */
    }

    robot.classList.add('is-dragging');
  });

  robot.addEventListener('pointermove', (event) => {
    if (!dragging) return;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    const { maxX, maxY } = bounds();

    moved = Math.max(moved, Math.hypot(deltaX, deltaY));
    x = clamp(originX + deltaX, 0, maxX);
    y = clamp(originY + deltaY, 0, maxY);

    place();
  });

  const endDrag = () => {
    if (!dragging) return;

    dragging = false;
    robot.classList.remove('is-dragging');

    if (moved < 6) {
      robot.classList.add('is-talking');
      window.setTimeout(() => robot.classList.remove('is-talking'), 2500);
    }
  };

  robot.addEventListener('pointerup', endDrag);
  robot.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', () => {
    const { maxX, maxY } = bounds();

    x = clamp(x, 0, maxX);
    y = clamp(y, 0, maxY);

    place();
  });
})(window.Portfolio);
