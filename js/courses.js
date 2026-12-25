/**
 * Komal's Makeover Academy - Courses Module
 * Renders course catalog, featured homepage courses, search/category/sort filtering,
 * syllabus & certificate details modal, and WhatsApp course enquiry links.
 */

(function (global) {
  'use strict';

  const KMACourses = {};
  let activeModalCourseId = null;

  function tr(key, vars) {
    return global.KMAI18n ? global.KMAI18n.t(key, vars) : key;
  }

  function locCourse(course) {
    return global.KMAI18n ? global.KMAI18n.localizeCourse(course) : course;
  }

  function locCat(cat) {
    return global.KMAI18n ? global.KMAI18n.translateValue(cat) : cat;
  }

  function createCourseCard(rawCourse) {
    const e = KMAUI.escapeHTML;
    const course = locCourse(rawCourse);
    const imgSrc = KMAStorage.resolveAssetPath(course.image);
    const waMsg = global.KMAI18n && global.KMAI18n.getLanguage() === 'mr'
      ? `नमस्कार! मला "${course.name}" (${course.duration}) बद्दल माहिती हवी आहे. कृपया आगामी बॅच वेळापत्रक आणि तपशील पाठवा.`
      : `Hello! I am interested in the "${course.name}" (${course.duration}). Please share the upcoming batch schedule and details.`;
    const waLink = KMAUI.buildWhatsAppUrl(waMsg);

    return `
      <article class="luxury-card" data-course-id="${e(course.id)}">
        <div class="card-media">
          <img src="${e(imgSrc)}" alt="${e(course.name)}" loading="lazy" />
          <div class="card-media-badges">
            <span class="card-pill">${e(course.category)}</span>
            <span class="card-pill card-pill--gold">${e(course.duration)}</span>
          </div>
        </div>
        <div class="card-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.4rem;">
            <span class="badge badge-pink">${e(course.level || tr('common.all'))}</span>
            <span class="meta-note">${e(course.batch || tr('common.flexible'))}</span>
          </div>
          <h3 class="card-title">${e(course.name)}</h3>
          <p class="card-desc">${e(course.description)}</p>

          <div class="card-meta-row">
            <div>
              <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">${e(tr('courses.durationLabel'))}</div>
              <div style="font-size:0.98rem;font-weight:700;color:var(--pink-primary);">${e(course.duration)}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">${e(tr('courses.certificationLabel'))}</div>
              <div style="font-size:0.82rem;font-weight:600;color:var(--gold-deep);">${e(course.certificate || locCat('Certified Diploma'))}</div>
            </div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-soft btn-sm js-course-details" data-id="${e(course.id)}">${e(tr('courses.detailsBtn'))}</button>
            <a href="admission.html?course=${encodeURIComponent(course.id)}" class="btn btn-primary btn-sm">${e(tr('courses.enrollNowBtn'))}</a>
            <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="flex-basis:100%;">${e(tr('nav.whatsappEnquiry'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function ensureCourseModal() {
    let modal = document.getElementById('kma-course-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'kma-course-modal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div>
            <span class="badge badge-gold" id="cm-category">Course</span>
            <h2 class="font-display" id="cm-title" style="font-size:1.95rem;margin-top:0.35rem;">Course Details</h2>
          </div>
          <button type="button" class="modal-close" id="cm-close" aria-label="Close modal">&times;</button>
        </div>
        <div class="modal-body" id="cm-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    const closeModal = () => {
      modal.classList.remove('open');
      activeModalCourseId = null;
    };
    modal.querySelector('#cm-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    return modal;
  }

  function openCourseModal(courseId) {
    const rawCourse = KMAStorage.getCourseById(courseId);
    if (!rawCourse) return;
    activeModalCourseId = courseId;
    const course = locCourse(rawCourse);
    const modal = ensureCourseModal();
    const e = KMAUI.escapeHTML;
    const imgSrc = KMAStorage.resolveAssetPath(course.image);
    const highlights = Array.isArray(course.highlights) ? course.highlights : [];
    const settings = KMAUI.getLocalizedSettings ? KMAUI.getLocalizedSettings() : KMAStorage.getSettings();
    const waMsg = global.KMAI18n && global.KMAI18n.getLanguage() === 'mr'
      ? `नमस्कार! मला ${settings.academyName} मधील "${course.name}" साठी बॅच व अभ्यासक्रमाची संपूर्ण माहिती हवी आहे.`
      : `Hello! I want complete batch & syllabus details for "${course.name}" at ${settings.academyName}.`;
    const waUrl = KMAUI.buildWhatsAppUrl(waMsg);

    modal.querySelector('#cm-category').textContent = `${course.category} • ${course.duration}`;
    modal.querySelector('#cm-title').textContent = course.name;
    modal.querySelector('#cm-body').innerHTML = `
      <div style="display:grid;gap:1.35rem;">
        <img src="${e(imgSrc)}" alt="${e(course.name)}" style="width:100%;max-height:270px;object-fit:cover;border-radius:16px;border:1px solid var(--border-subtle);" />
        <p style="color:var(--text-secondary);margin:0;">${e(course.description)}</p>

        <div class="receipt-grid" style="background:var(--bg-secondary);padding:1.15rem;border-radius:14px;border:1px solid var(--border-subtle);">
          <div class="receipt-item"><span>${e(tr('courses.durationLabel'))}</span><strong>${e(course.duration)}</strong></div>
          <div class="receipt-item"><span>${e(tr('courses.categoryLabel'))}</span><strong style="color:var(--pink-primary);">${e(course.category)}</strong></div>
          <div class="receipt-item"><span>${e(tr('courses.skillLevelLabel'))}</span><strong>${e(course.level || locCat('All Levels'))}</strong></div>
          <div class="receipt-item"><span>${e(tr('courses.batchScheduleLabel'))}</span><strong>${e(course.batch || tr('common.flexible'))}</strong></div>
          <div class="receipt-item"><span>${e(tr('courses.certificationLabel'))}</span><strong>${e(course.certificate || settings.certificateTitle)}</strong></div>
          <div class="receipt-item"><span>${e(tr('courses.kitBonusLabel'))}</span><strong>${e(course.kitIncluded || locCat('Practice Tools Provided'))}</strong></div>
        </div>

        ${
          highlights.length
            ? `<div>
                <h4 class="font-display" style="font-size:1.4rem;margin-bottom:0.65rem;">${e(tr('courses.whatYouMaster'))}</h4>
                <ul class="feature-list" style="margin:0;">
                  ${highlights.map(item => `<li><span class="check-dot">✓</span><span>${e(item)}</span></li>`).join('')}
                </ul>
              </div>`
            : ''
        }

        <div style="background:var(--gold-soft);padding:1rem 1.15rem;border-radius:12px;border:1px solid var(--border-subtle);font-size:0.88rem;">
          <strong>${e(tr('courses.certInfoPrefix'))}</strong> ${e(settings.certificateNote)}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="admission.html?course=${encodeURIComponent(course.id)}" class="btn btn-primary" style="flex:1;">${e(tr('courses.proceedAdmission'))}</a>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">${e(tr('courses.enquireWhatsapp'))}</a>
        </div>
      </div>
    `;
    modal.classList.add('open');
  }

  function bindCourseDetailDelegation(container) {
    if (!container || container.dataset.boundCourseModal) return;
    container.dataset.boundCourseModal = '1';
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.js-course-details');
      if (btn) {
        openCourseModal(btn.getAttribute('data-id'));
      }
    });
  }

  function renderFeaturedCourses() {
    const grid = document.getElementById('featured-courses-grid');
    if (!grid) return;
    const courses = KMAStorage.getCourses();
    const featured = courses.filter(c => c.featured);
    const list = (featured.length ? featured : courses).slice(0, 4);
    grid.innerHTML = list.map(createCourseCard).join('');
    bindCourseDetailDelegation(grid);
  }

  function initCoursesPage() {
    const grid = document.getElementById('courses-catalog-grid');
    if (!grid) return;

    const searchInput = document.getElementById('course-search-input');
    const filterContainer = document.getElementById('course-filter-pills');
    const sortSelect = document.getElementById('course-sort-select');
    const countLabel = document.getElementById('course-result-count');

    let activeCategory = 'All';

    function renderFilterPills() {
      if (!filterContainer) return;
      const courses = KMAStorage.getCourses();
      const categories = ['All', ...Array.from(new Set(courses.map(c => c.category).filter(Boolean)))];
      filterContainer.innerHTML = categories
        .map(
          cat =>
            `<button type="button" class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-category="${KMAUI.escapeHTML(cat)}">${KMAUI.escapeHTML(locCat(cat))}</button>`
        )
        .join('');
    }

    function renderCatalog() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const sortBy = sortSelect ? sortSelect.value : 'default';
      let items = KMAStorage.getCourses();

      if (activeCategory !== 'All') {
        items = items.filter(c => c.category === activeCategory);
      }

      if (query) {
        items = items.filter(c => {
          const text = global.KMAI18n
            ? global.KMAI18n.getLocalizedCourseSearchText(c)
            : [c.name, c.category, c.level, c.duration, c.description, ...(c.highlights || [])].join(' ').toLowerCase();
          return text.includes(query);
        });
      }

      if (sortBy === 'name-asc') {
        items = [...items].sort((a, b) => locCourse(a).name.localeCompare(locCourse(b).name));
      } else if (sortBy === 'name-desc') {
        items = [...items].sort((a, b) => locCourse(b).name.localeCompare(locCourse(a).name));
      }

      if (countLabel) {
        countLabel.textContent = items.length === 1
          ? tr('courses.showingSingle', { n: items.length })
          : tr('courses.showingPlural', { n: items.length });
      }

      if (!items.length) {
        grid.innerHTML = `
          <div class="form-panel" style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;">
            <h3 class="font-display" style="font-size:1.9rem;margin-bottom:0.5rem;">${KMAUI.escapeHTML(tr('courses.noneTitle'))}</h3>
            <p style="color:var(--text-secondary);">${KMAUI.escapeHTML(tr('courses.noneDesc'))}</p>
            <button type="button" class="btn btn-primary btn-sm" id="reset-course-filters">${KMAUI.escapeHTML(tr('courses.showAllBtn'))}</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-course-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (sortSelect) sortSelect.value = 'default';
            activeCategory = 'All';
            renderFilterPills();
            renderCatalog();
          });
        }
        return;
      }

      grid.innerHTML = items.map(createCourseCard).join('');
      bindCourseDetailDelegation(grid);
    }

    if (filterContainer) {
      filterContainer.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        activeCategory = pill.getAttribute('data-category');
        renderFilterPills();
        renderCatalog();
      });
    }

    if (searchInput) searchInput.addEventListener('input', renderCatalog);
    if (sortSelect) sortSelect.addEventListener('change', renderCatalog);

    window.addEventListener('storage', () => {
      renderFilterPills();
      renderCatalog();
    });

    document.addEventListener('kma:langchange', () => {
      renderFilterPills();
      renderCatalog();
    });

    renderFilterPills();
    renderCatalog();
  }

  document.addEventListener('kma:langchange', () => {
    renderFeaturedCourses();
    if (activeModalCourseId) {
      const modal = document.getElementById('kma-course-modal');
      if (modal && modal.classList.contains('open')) {
        openCourseModal(activeModalCourseId);
      }
    }
  });

  KMACourses.openCourseModal = openCourseModal;
  KMACourses.renderFeaturedCourses = renderFeaturedCourses;
  KMACourses.initCoursesPage = initCoursesPage;

  document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedCourses();
    initCoursesPage();
  });

  global.KMACourses = KMACourses;
})(window);
