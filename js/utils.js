/* Shared helpers exposed on window.Portfolio. */
(function (global) {
  'use strict';

  const App = global.Portfolio = global.Portfolio || {};

  App.$ = (selector, context = document) => context.querySelector(selector);
  App.$$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  App.clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  App.ease = (t) => t * t * (3 - 2 * t);
})(window);
