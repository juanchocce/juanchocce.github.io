/**
 * Main Application Entry Point
 * Initializes Theme, i18n Language, Portfolio Grid, Modal & Mobile Navigation.
 */

import { initTheme } from './js/theme.js';
import { initLang } from './js/lang.js';
import { initProjects } from './js/projects.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Core System Modules
  initTheme();
  initLang();
  initProjects();

  // Mobile Navigation Drawer Toggle
  setupMobileNav();

  console.log('Juan Chocce BI Portfolio initialized cleanly.');
});

function setupMobileNav() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}
