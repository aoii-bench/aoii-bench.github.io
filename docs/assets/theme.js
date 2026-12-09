'use strict';

(() => {
  const key = 'aoii-bench-theme';
  const preference = matchMedia('(prefers-color-scheme: dark)');
  let stored = null;
  try {
    const value = localStorage.getItem(key);
    if (value === 'light' || value === 'dark') stored = value;
  } catch (_) {
    // Theme selection remains available for this page view.
  }
  let theme = stored || (preference.matches ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="color-scheme"]');

  function apply(value) {
    theme = value;
    document.documentElement.dataset.theme = value;
    document.documentElement.style.colorScheme = value;
    if (meta) meta.content = value;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-pressed', String(value === 'dark'));
    });
    window.dispatchEvent(new Event('aoii-themechange'));
  }

  apply(theme);
  document.addEventListener('DOMContentLoaded', () => {
    apply(theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
      apply(theme === 'dark' ? 'light' : 'dark');
      stored = theme;
      try { localStorage.setItem(key, theme); } catch (_) { /* Continue without persistence. */ }
    }));
  });
  preference.addEventListener('change', event => {
    if (!stored) apply(event.matches ? 'dark' : 'light');
  });
  let printTheme = null;
  window.addEventListener('beforeprint', () => {
    printTheme = theme;
    apply('light');
  });
  window.addEventListener('afterprint', () => {
    if (printTheme) apply(printTheme);
    printTheme = null;
  });
})();
