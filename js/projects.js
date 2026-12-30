/**
 * Projects Controller — 2-Tier Portfolio Grid, Domain Filters & Accessible Modal (V4)
 */

import { PROJECTS } from './data/projects.js';
import { getLang, t } from './lang.js';

let activeFilter = 'all';
let activeProjectId = null;
let activeVersion = 'current'; // 'current' | 'legacy'
let activeImageIndex = 0;
let previousFocus = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getActiveImages(project) {
  if (!project) return [];
  if (activeVersion === 'legacy' && Array.isArray(project.legacyImages) && project.legacyImages.length > 0) {
    return project.legacyImages;
  }
  return Array.isArray(project.images) ? project.images : [];
}

function setVisible(el, visible) {
  if (!el) return;
  el.hidden = !visible;
  el.classList.toggle('is-hidden', !visible);
}

function renderArchFlowHtml(steps = []) {
  return steps
    .map((step, i) => {
      const arrow = i < steps.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : '';
      return `<span class="arch-node">${escapeHtml(step)}</span>${arrow}`;
    })
    .join('');
}

function renderProjectCard(project, lang, isWideLab = false) {
  const title = project.title[lang] || project.title.es;
  const subtitle = project.subtitle[lang] || project.subtitle.es;
  const category = project.category[lang] || project.category.es;
  const period = project.period[lang] || project.period.es;
  const hasImages = Array.isArray(project.images) && project.images.length > 0;
  const viewLabel = t('projects.viewCase', lang) || 'Ver caso técnico →';

  let headerHtml = '';
  if (hasImages) {
    headerHtml = `
      <div class="project-media">
        <img
          src="${escapeHtml(project.images[0])}"
          alt="${escapeHtml(title)}"
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          class="project-thumb"
        >
      </div>
    `;
  } else {
    const tagText = project.isConfidential
      ? t('projects.ndaTag', lang)
      : t('projects.saasTag', lang);
    const contextText =
      (project.archContext && (project.archContext[lang] || project.archContext.es)) || category;

    headerHtml = `
      <div class="project-arch-cover">
        <span class="arch-tag">${escapeHtml(tagText)}</span>
        <div class="arch-flow">${renderArchFlowHtml(project.archFlow || [])}</div>
        <p class="arch-context">${escapeHtml(contextText)}</p>
      </div>
    `;
  }

  const bodyKpisHtml = `
    <div class="project-kpis">
      ${(project.kpis || [])
        .slice(0, 2)
        .map(
          (kpi) => `
            <div>
              <span class="project-kpi-val">${escapeHtml(kpi.value)}</span>
              <span class="project-kpi-lbl">${escapeHtml(kpi.label[lang] || kpi.label.es)}</span>
            </div>
          `
        )
        .join('')}
    </div>
  `;

  const visibleStack = project.stack.slice(0, 3);
  const extraCount = project.stack.length - visibleStack.length;
  const stackHtml =
    visibleStack.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('') +
    (extraCount > 0 ? `<span class="chip chip-more">+${extraCount}</span>` : '');

  const cardClass = isWideLab ? 'project-card project-card-wide' : 'project-card';

  return `
    <article class="${cardClass}" data-project-id="${escapeHtml(project.id)}">
      ${headerHtml}
      <div class="project-body">
        <div class="project-meta">
          <span class="project-category">${escapeHtml(category)}</span>
          <span class="project-period">${escapeHtml(period)}</span>
        </div>
        <h4 class="project-title">${escapeHtml(title)}</h4>
        <p class="project-summary">${escapeHtml(subtitle)}</p>
        ${bodyKpisHtml}
        <div class="project-stack">${stackHtml}</div>
        <div class="project-card-footer">
          <button type="button" class="project-open-btn" data-open-project="${escapeHtml(project.id)}">
            <span>${escapeHtml(viewLabel)}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const lang = getLang();
  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === activeFilter);

  const featured = filtered.filter((p) => p.tier === 'featured');
  const lab = filtered.filter((p) => p.tier === 'lab');

  const tierFeatured = document.getElementById('tier-featured');
  const gridFeatured = document.getElementById('grid-featured');
  const countFeatured = document.getElementById('count-featured');

  const tierLab = document.getElementById('tier-lab');
  const gridLab = document.getElementById('grid-lab');
  const countLab = document.getElementById('count-lab');

  if (tierFeatured && gridFeatured && countFeatured) {
    setVisible(tierFeatured, featured.length > 0);
    countFeatured.textContent = String(featured.length).padStart(2, '0');
    gridFeatured.innerHTML = featured.map((p) => renderProjectCard(p, lang, false)).join('');
  }

  if (tierLab && gridLab && countLab) {
    setVisible(tierLab, lab.length > 0);
    countLab.textContent = String(lab.length).padStart(2, '0');
    const useWideLead = activeFilter === 'all' && lab.length === 7;
    gridLab.innerHTML = lab
      .map((p, idx) => renderProjectCard(p, lang, useWideLead && idx === 0))
      .join('');
  }

  attachCardHandlers();
}

function attachCardHandlers() {
  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-open-project');
      openModal(id);
    });
  });

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const id = card.getAttribute('data-project-id');
      openModal(id);
    });
  });
}

function setupFilters() {
  const filterButtons = document.querySelectorAll('#project-filters .filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderProjects();
    });
  });
}

function getFocusableInModal(modal) {
  return Array.from(
    modal.querySelectorAll(
      'a[href]:not([hidden]), button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function updateCarousel() {
  const project = PROJECTS.find((p) => p.id === activeProjectId);
  if (!project) return;

  const images = getActiveImages(project);
  const imgEl = document.getElementById('carousel-img');
  const counterEl = document.getElementById('carousel-counter');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (!images.length) return;

  if (activeImageIndex >= images.length) activeImageIndex = 0;
  const lang = getLang();
  const title = project.title[lang] || project.title.es;

  if (imgEl) {
    imgEl.src = images[activeImageIndex];
    imgEl.alt = `${title} (${activeImageIndex + 1}/${images.length})`;
  }

  if (counterEl) {
    const cur = String(activeImageIndex + 1).padStart(2, '0');
    const tot = String(images.length).padStart(2, '0');
    counterEl.textContent = `${cur} / ${tot}`;
  }

  const single = images.length <= 1;
  setVisible(prevBtn, !single);
  setVisible(nextBtn, !single);
}

function renderModalContent(project) {
  const lang = getLang();

  const catEl = document.getElementById('modal-cat');
  const periodEl = document.getElementById('modal-period');
  const titleEl = document.getElementById('modal-title');
  const kpisEl = document.getElementById('modal-kpis');
  const problemEl = document.getElementById('modal-problem');
  const archEl = document.getElementById('modal-architecture');
  const impactEl = document.getElementById('modal-impact');
  const stackEl = document.getElementById('modal-stack');

  if (catEl) catEl.textContent = project.category[lang] || project.category.es;
  if (periodEl) periodEl.textContent = project.period[lang] || project.period.es;
  if (titleEl) titleEl.textContent = project.title[lang] || project.title.es;
  if (problemEl) problemEl.textContent = project.problem[lang] || project.problem.es;
  if (archEl) archEl.textContent = project.architecture[lang] || project.architecture.es;
  if (impactEl) impactEl.textContent = project.impact[lang] || project.impact.es;

  if (kpisEl) {
    kpisEl.innerHTML = (project.kpis || [])
      .map(
        (kpi) => `
          <div class="modal-kpi-card">
            <span class="modal-kpi-val">${escapeHtml(kpi.value)}</span>
            <span class="modal-kpi-lbl">${escapeHtml(kpi.label[lang] || kpi.label.es)}</span>
          </div>
        `
      )
      .join('');
  }

  if (stackEl) {
    stackEl.innerHTML = project.stack
      .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
      .join('');
  }

  // Stage: Carousel vs Architecture Plate
  const carouselStage = document.getElementById('modal-carousel-stage');
  const archStage = document.getElementById('modal-arch-stage');
  const versionSwitch = document.getElementById('modal-version-switch');

  const hasImages = Array.isArray(project.images) && project.images.length > 0;
  if (hasImages) {
    setVisible(carouselStage, true);
    setVisible(archStage, false);

    const hasLegacy = Array.isArray(project.legacyImages) && project.legacyImages.length > 0;
    if (versionSwitch) {
      setVisible(versionSwitch, hasLegacy);
      versionSwitch.querySelectorAll('.version-btn').forEach((btn) => {
        const isSelected = btn.getAttribute('data-version') === activeVersion;
        btn.setAttribute('aria-pressed', String(isSelected));
      });
    }
    updateCarousel();
  } else {
    setVisible(carouselStage, false);
    setVisible(archStage, true);

    const archTag = document.getElementById('modal-arch-tag');
    const archFlow = document.getElementById('modal-arch-flow');
    const archNote = document.getElementById('modal-arch-note');

    if (archTag) {
      archTag.textContent = project.isConfidential
        ? t('projects.ndaTag', lang)
        : t('projects.saasTag', lang);
    }
    if (archFlow) archFlow.innerHTML = renderArchFlowHtml(project.archFlow || []);
    if (archNote) {
      archNote.textContent = project.isConfidential
        ? t('projects.ndaNote', lang)
        : t('projects.saasNote', lang);
    }
  }

  // Conditional Repo & Demo Links (preserve inner SVG by updating .btn-label only)
  const actionsWrap = document.getElementById('modal-actions');
  const btnRepo = document.getElementById('modal-btn-repo');
  const btnDemo = document.getElementById('modal-btn-demo');

  const hasRepo = Boolean(project.links && project.links.repo);
  const hasDemo = Boolean(project.links && project.links.demo);

  if (btnRepo) {
    setVisible(btnRepo, hasRepo);
    if (hasRepo) {
      btnRepo.setAttribute('href', project.links.repo);
      const lbl = btnRepo.querySelector('.btn-label');
      if (lbl) lbl.textContent = t('modal.btnRepo', lang);
    } else {
      btnRepo.removeAttribute('href');
    }
  }

  if (btnDemo) {
    setVisible(btnDemo, hasDemo);
    if (hasDemo) {
      btnDemo.setAttribute('href', project.links.demo);
      const lbl = btnDemo.querySelector('.btn-label');
      const demoKey = project.links.demoType === 'site' ? 'modal.btnSite' : 'modal.btnDemo';
      if (lbl) lbl.textContent = t(demoKey, lang);
    } else {
      btnDemo.removeAttribute('href');
    }
  }

  setVisible(actionsWrap, hasRepo || hasDemo);
}

function resetModalLinks() {
  const actionsWrap = document.getElementById('modal-actions');
  const btnRepo = document.getElementById('modal-btn-repo');
  const btnDemo = document.getElementById('modal-btn-demo');

  if (btnRepo) {
    btnRepo.removeAttribute('href');
    setVisible(btnRepo, false);
  }
  if (btnDemo) {
    btnDemo.removeAttribute('href');
    setVisible(btnDemo, false);
  }
  setVisible(actionsWrap, false);
}

export function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  resetModalLinks();
  previousFocus = document.activeElement;
  activeProjectId = projectId;
  activeVersion = 'current';
  activeImageIndex = 0;

  renderModalContent(project);

  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  if (overlay) {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  if (closeBtn) {
    closeBtn.focus();
  }
}

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay || !overlay.classList.contains('active')) return;

  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeProjectId = null;
  resetModalLinks();

  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus();
  }
  previousFocus = null;
}

function stepSlide(delta) {
  const project = PROJECTS.find((p) => p.id === activeProjectId);
  const images = getActiveImages(project);
  if (images.length <= 1) return;
  activeImageIndex = (activeImageIndex + delta + images.length) % images.length;
  updateCarousel();
}

function setupModalListeners() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const versionSwitch = document.getElementById('modal-version-switch');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

  if (versionSwitch) {
    versionSwitch.querySelectorAll('.version-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextVer = btn.getAttribute('data-version');
        if (nextVer === activeVersion) return;
        activeVersion = nextVer;
        activeImageIndex = 0;
        versionSwitch.querySelectorAll('.version-btn').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        updateCarousel();
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!overlay || !overlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key === 'ArrowLeft') {
      stepSlide(-1);
      return;
    }

    if (e.key === 'ArrowRight') {
      stepSlide(1);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusableInModal(overlay);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

export function initProjects() {
  setupFilters();
  setupModalListeners();
  renderProjects();

  window.addEventListener('languageChanged', () => {
    renderProjects();
    if (activeProjectId) {
      const project = PROJECTS.find((p) => p.id === activeProjectId);
      if (project) renderModalContent(project);
    }
  });
}
