/**
 * Theme Module — Dual Warm Charcoal / Paper switcher (V4)
 * Respects OS prefers-color-scheme until user explicitly toggles; updates aria-pressed.
 */

import { updateAriaLabels } from './lang.js';

function applyTheme(theme, persist = false) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);

  if (persist) {
    localStorage.setItem('theme', safeTheme);
  }

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(safeTheme === 'dark'));
  }

  updateAriaLabels();
}

export function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const initialTheme = savedTheme || (mediaQuery.matches ? 'dark' : 'light');

  // Apply initial state WITHOUT overwriting localStorage
  applyTheme(initialTheme, false);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme');
      applyTheme(active === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow OS changes automatically only if user has not set a manual preference
  if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }
}
