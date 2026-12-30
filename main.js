/**
 * Main Application Entry Point (V4)
 * Initializes Theme, i18n, Portfolio, Mobile Navigation & Direct Copy Email.
 */

import { initTheme } from './js/theme.js';
import { initLang, t, updateAriaLabels } from './js/lang.js';
import { initProjects } from './js/projects.js';

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initTheme();
  initProjects();
  setupMobileNav();
  setupCopyEmail();
});

function setupMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  if (!menuBtn || !navMenu) return;

  const setOpen = (isOpen) => {
    navMenu.classList.toggle('is-open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    updateAriaLabels();
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('is-open');
    setOpen(!isOpen);
  });

  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

function setupCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-copy') || 'juan.choccepuma@gmail.com';
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        copied = true;
      } catch {
        copied = false;
      }
      document.body.removeChild(temp);
    }

    const labelSpan = copyBtn.querySelector('[data-i18n]');
    if (copied && labelSpan) {
      labelSpan.textContent = t('contact.copiedAction') || 'Copiado';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        labelSpan.textContent = t('contact.copyAction') || 'Copiar';
      }, 2200);
    }
  });
}
