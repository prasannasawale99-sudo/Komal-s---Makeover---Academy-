/**
 * Komal's Makeover Academy - Shared Frontend UI, Navigation, Theme & Utilities
 */

(function (global) {
  'use strict';

  const KMAUI = {};

  function tr(key, vars) {
    if (global.KMAI18n && typeof global.KMAI18n.t === 'function') {
      return global.KMAI18n.t(key, vars);
    }
    return key;
  }

  function getLang() {
    if (global.KMAI18n && typeof global.KMAI18n.getLanguage === 'function') {
      return global.KMAI18n.getLanguage();
    }
    return 'en';
  }

  function getLocalizedSettings() {
    const raw = KMAStorage.getSettings();
    if (global.KMAI18n && typeof global.KMAI18n.localizeSettings === 'function') {
      return global.KMAI18n.localizeSettings(raw);
    }
    return raw;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return escapeHTML(dateStr);
    const locale = getLang() === 'mr' ? 'mr-IN' : 'en-IN';
    return d.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function showToast(message, type) {
    let container = document.getElementById('kma-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'kma-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast--error' : 'toast--success'}`;
    toast.innerHTML = `<span>${type === 'error' ? '⚠' : '✦'}</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  function buildWhatsAppUrl(customMessage) {
    const settings = getLocalizedSettings();
    const num = String(settings.whatsappNumber || '919766135372').replace(/[^0-9]/g, '');
    const defaultMsg = getLang() === 'mr'
      ? `नमस्कार ${settings.academyName}! मला कोर्सेस आणि ब्रायडल मेकअप बुकिंगबद्दल माहिती हवी आहे.`
      : `Hello ${settings.academyName}! I would like to enquire about courses and bridal makeup bookings.`;
    const msg = encodeURIComponent(customMessage || defaultMsg);
    return `https://wa.me/${num}?text=${msg}`;
  }

  function getCurrentPageName() {
    const path = window.location.pathname.replace(/\\/g, '/');
    const last = path.split('/').pop() || 'index.html';
    return last.toLowerCase();
  }

  function renderSharedChrome() {
    const settings = getLocalizedSettings();
    const current = getCurrentPageName();
    const logoSrc = KMAStorage.resolveAssetPath('images/logo.png');
    const langSwitcherHTML = global.KMAI18n ? global.KMAI18n.buildLanguageSwitcherHTML() : '';

    // Apply saved theme immediately
    const savedTheme = KMAStorage.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Announcement Bar
    const annEl = document.getElementById('site-announcement');
    if (annEl) {
      annEl.textContent = settings.announcementText;
    }

    // Header
    const headerEl = document.getElementById('site-header');
    if (headerEl) {
      const navItems = [
        { href: 'index.html', label: tr('nav.home') },
        { href: 'about.html', label: tr('nav.about') },
        { href: 'courses.html', label: tr('nav.courses') },
        { href: 'services.html', label: tr('nav.services') },
        { href: 'gallery.html', label: tr('nav.gallery') },
        { href: 'admission.html', label: tr('nav.admission') },
        { href: 'contact.html', label: tr('nav.contact') }
      ];

      headerEl.innerHTML = `
        <div class="container nav-wrap">
          <a href="index.html" class="brand-link" aria-label="${escapeHTML(settings.academyName)}">
            <img src="${logoSrc}" alt="${escapeHTML(settings.academyName)} Logo" class="brand-logo" />
            <div class="brand-text">
              <span class="brand-name">${escapeHTML(settings.academyName)}</span>
              <span class="brand-sub">${escapeHTML(settings.tagline)}</span>
            </div>
          </a>

          <ul class="nav-links" aria-label="Main navigation">
            ${navItems
              .map(
                item =>
                  `<li><a href="${item.href}" class="${current === item.href ? 'active' : ''}">${escapeHTML(item.label)}</a></li>`
              )
              .join('')}
          </ul>

          <div class="nav-actions">
            ${langSwitcherHTML}
            <button type="button" class="icon-btn" id="theme-toggle-btn" title="${escapeHTML(tr('nav.themeToggle'))}" aria-label="${escapeHTML(tr('nav.themeToggle'))}">
              ${savedTheme === 'dark' ? '☀' : '☾'}
            </button>
            <a href="admin/login.html" class="icon-btn nav-admin-desktop" title="${escapeHTML(tr('nav.adminDashboard'))}" aria-label="${escapeHTML(tr('nav.adminDashboard'))}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>
              </svg>
            </a>
            <a href="services.html#book-appointment" class="btn btn-primary btn-sm nav-cta-desktop">${escapeHTML(tr('nav.bookNow'))}</a>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-open" aria-label="Open Navigation Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
      `;

      // Mobile Drawer
      let drawer = document.getElementById('mobile-drawer');
      if (!drawer) {
        drawer = document.createElement('div');
        drawer.id = 'mobile-drawer';
        drawer.className = 'mobile-drawer';
        document.body.appendChild(drawer);
      }
      drawer.innerHTML = `
        <div class="mobile-drawer-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong class="font-display" style="font-size:1.4rem;">${escapeHTML(tr('nav.menu'))}</strong>
            <button type="button" class="modal-close" id="mobile-menu-close" aria-label="Close Menu">&times;</button>
          </div>
          <div class="mobile-lang-row">
            <span style="font-size:0.85rem;font-weight:700;color:var(--text-secondary);">${escapeHTML(tr('nav.language'))}</span>
            ${langSwitcherHTML}
          </div>
          <ul class="mobile-nav-list">
            ${navItems
              .map(
                item =>
                  `<li><a href="${item.href}" class="${current === item.href ? 'active' : ''}">${escapeHTML(item.label)}<span>→</span></a></li>`
              )
              .join('')}
            <li><a href="admin/login.html">${escapeHTML(tr('nav.adminDashboard'))}<span>⚙</span></a></li>
          </ul>
          <a href="services.html#book-appointment" class="btn btn-primary" style="margin-top:auto;">${escapeHTML(tr('nav.bookAppointment'))}</a>
          <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener" class="btn btn-whatsapp">${escapeHTML(tr('nav.whatsappEnquiry'))}</a>
        </div>
      `;

      const openBtn = document.getElementById('mobile-menu-open');
      const closeBtn = document.getElementById('mobile-menu-close');
      if (openBtn) openBtn.addEventListener('click', () => drawer.classList.add('open'));
      if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
      if (!drawer.dataset.boundBackdrop) {
        drawer.dataset.boundBackdrop = '1';
        drawer.addEventListener('click', (e) => {
          if (e.target === drawer || e.target.closest('.mobile-nav-list a, .mobile-drawer-panel > a.btn')) {
            drawer.classList.remove('open');
          }
        });
      }
    }

    // Theme Toggle Binding
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = KMAStorage.getTheme() === 'dark' ? 'light' : 'dark';
        KMAStorage.setTheme(next);
        themeBtn.textContent = next === 'dark' ? '☀' : '☾';
      });
    }

    // Footer
    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
      footerEl.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex;align-items:center;gap:0.8rem;margin-bottom:1rem;">
                <img src="${logoSrc}" alt="${escapeHTML(settings.academyName)}" style="width:48px;height:48px;border-radius:50%;border:1.5px solid #e0b86c;object-fit:cover;background:#fff;">
                <div>
                  <div class="font-display" style="font-size:1.45rem;color:#fff;font-weight:700;">${escapeHTML(settings.academyName)}</div>
                  <div style="font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:#e0b86c;">${escapeHTML(settings.tagline)}</div>
                </div>
              </div>
              <p style="color:#d6bfca;font-size:0.9rem;max-width:34ch;">
                ${escapeHTML(tr('footer.taglineDesc', { founder: settings.founderName }))}
              </p>
              <div style="display:flex;gap:0.65rem;margin-top:1.1rem;flex-wrap:wrap;">
                <a href="${escapeHTML(settings.instagramUrl)}" target="_blank" rel="noopener" class="btn btn-sm btn-outline" style="color:#f7eaf0;border-color:#e0b86c;">${escapeHTML(tr('footer.instagramBtn', { handle: settings.instagramHandle }))}</a>
              </div>
            </div>

            <div>
              <div class="footer-heading">${escapeHTML(tr('footer.academyHeading'))}</div>
              <ul class="footer-links">
                <li><a href="about.html">${escapeHTML(tr('footer.linkAbout'))}</a></li>
                <li><a href="courses.html">${escapeHTML(tr('footer.linkCourses'))}</a></li>
                <li><a href="admission.html">${escapeHTML(tr('footer.linkAdmission'))}</a></li>
                <li><a href="gallery.html#student-work">${escapeHTML(tr('footer.linkPortfolio'))}</a></li>
                <li><a href="admin/login.html">${escapeHTML(tr('footer.linkAdmin'))}</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">${escapeHTML(tr('footer.servicesHeading'))}</div>
              <ul class="footer-links">
                <li><a href="services.html">${escapeHTML(tr('footer.linkBridal'))}</a></li>
                <li><a href="services.html">${escapeHTML(tr('footer.linkEngagement'))}</a></li>
                <li><a href="services.html">${escapeHTML(tr('footer.linkPreBridal'))}</a></li>
                <li><a href="services.html#book-appointment">${escapeHTML(tr('footer.linkBook'))}</a></li>
                <li><a href="services.html#track-booking">${escapeHTML(tr('footer.linkTrack'))}</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">${escapeHTML(tr('footer.visitHeading'))}</div>
              <ul class="footer-links">
                <li>${escapeHTML(settings.address)}</li>
                <li><strong>${escapeHTML(tr('footer.phoneLabel'))}</strong> <a href="tel:${escapeHTML(settings.phone)}">${escapeHTML(settings.phone)}</a></li>
                <li><strong>${escapeHTML(tr('footer.emailLabel'))}</strong> <a href="mailto:${escapeHTML(settings.email)}">${escapeHTML(settings.email)}</a></li>
                <li>${escapeHTML(settings.workingHours)}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${escapeHTML(settings.academyName)}. ${escapeHTML(tr('footer.rights'))}</span>
            <span>${escapeHTML(tr('footer.editionNote'))}</span>
          </div>
        </div>
      `;
    }

    // Floating WhatsApp CTA (public pages only)
    const isAdminPage = /\/admin(\/|$)/i.test(window.location.pathname.replace(/\\/g, '/'));
    let waFloat = document.getElementById('kma-wa-float');
    if (!isAdminPage && !waFloat) {
      waFloat = document.createElement('a');
      waFloat.id = 'kma-wa-float';
      waFloat.className = 'whatsapp-float no-print';
      waFloat.target = '_blank';
      waFloat.rel = 'noopener';
      waFloat.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.54A9.93 9.93 0 1 0 12.04 2Zm5.8 14.07c-.24.69-1.42 1.32-1.95 1.39-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.15-.19-1.18-1.57-1.18-3s.75-2.12 1.02-2.41c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.04.89 2.19.07.15.12.33.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.12.08.7-.16 1.39Z"/>
        </svg>
        <span></span>
      `;
      document.body.appendChild(waFloat);
    }
    if (waFloat) {
      waFloat.href = buildWhatsAppUrl();
      waFloat.setAttribute('aria-label', tr('nav.whatsappEnquiry'));
      const labelSpan = waFloat.querySelector('span');
      if (labelSpan) labelSpan.textContent = tr('nav.whatsappEnquiry');
    }
  }

  /**
   * Initializes interactive Before & After comparison sliders on any container.
   * Supports mouse, pointer, and iOS/Android touch dragging anywhere across the image.
   */
  function initBeforeAfterSliders(root) {
    const scope = root || document;
    scope.querySelectorAll('.ba-slider').forEach(slider => {
      const range = slider.querySelector('.ba-range');
      const afterWrap = slider.querySelector('.ba-after-wrap');
      const divider = slider.querySelector('.ba-divider');
      if (!range || !afterWrap || !divider) return;

      const update = (val) => {
        const pct = Math.min(98, Math.max(2, Number(val)));
        afterWrap.style.clipPath = `inset(0 0 0 ${pct}%)`;
        divider.style.left = `${pct}%`;
        if (String(range.value) !== String(Math.round(pct))) {
          range.value = Math.round(pct);
        }
      };

      const updateFromClientX = (clientX) => {
        const rect = slider.getBoundingClientRect();
        if (!rect.width) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        update(pct);
      };

      update(range.value || 50);
      range.addEventListener('input', (e) => update(e.target.value));
      range.addEventListener('change', (e) => update(e.target.value));

      let isDragging = false;
      slider.addEventListener('pointerdown', (e) => {
        isDragging = true;
        updateFromClientX(e.clientX);
      });
      slider.addEventListener('pointermove', (e) => {
        if (isDragging) updateFromClientX(e.clientX);
      });
      slider.addEventListener('pointerup', () => { isDragging = false; });
      slider.addEventListener('pointercancel', () => { isDragging = false; });

      slider.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) {
          updateFromClientX(e.touches[0].clientX);
        }
      }, { passive: true });
      slider.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
          updateFromClientX(e.touches[0].clientX);
        }
      }, { passive: true });
    });
  }

  /**
   * Populates dynamic site-wide settings into matching data-setting elements.
   */
  function hydrateSettingsPlaceholders() {
    const settings = getLocalizedSettings();
    document.querySelectorAll('[data-setting]').forEach(el => {
      const key = el.getAttribute('data-setting');
      if (settings[key] !== undefined) {
        if (el.tagName === 'IFRAME') {
          el.src = settings[key];
        } else {
          el.textContent = settings[key];
        }
      }
    });
    document.querySelectorAll('[data-setting-href]').forEach(el => {
      const hrefKey = el.getAttribute('data-setting-href');
      if (settings[hrefKey] !== undefined) {
        el.href = settings[hrefKey] || '#';
      }
    });
  }

  /**
   * Displays a full-screen cinematic brand logo intro on site entry.
   */
  function showCinematicIntro() {
    if (!document.body || document.getElementById('kma-cine-intro')) return;

    const settings = getLocalizedSettings();
    const logoSrc = KMAStorage.resolveAssetPath('images/logo.png');
    const prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const overlay = document.createElement('div');
    overlay.id = 'kma-cine-intro';
    overlay.className = 'kma-cine-intro';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', settings.academyName);

    overlay.innerHTML = `
      <div class="kma-cine-bar kma-cine-bar--top"></div>
      <div class="kma-cine-bar kma-cine-bar--bottom"></div>
      <div class="kma-cine-particles" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="kma-cine-flare" aria-hidden="true"></div>
      <div class="kma-cine-stage">
        <div class="kma-cine-crest-wrap">
          <div class="kma-cine-halo" aria-hidden="true"></div>
          <svg class="kma-cine-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <linearGradient id="kmaGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff4d2" />
                <stop offset="50%" stop-color="#e0b86c" />
                <stop offset="100%" stop-color="#b58234" />
              </linearGradient>
            </defs>
            <circle class="kma-cine-ring-outer" cx="100" cy="100" r="92" />
            <circle class="kma-cine-ring-inner" cx="100" cy="100" r="82" />
          </svg>
          <div class="kma-cine-emblem">
            <img src="${escapeHTML(logoSrc)}" alt="${escapeHTML(settings.academyName)}" />
            <div class="kma-cine-sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="kma-cine-copy">
          <span class="kma-cine-badge">${escapeHTML(tr('cine.badge'))}</span>
          <div class="kma-cine-title">${escapeHTML(settings.academyName)}</div>
          <div class="kma-cine-divider" aria-hidden="true"></div>
          <p class="kma-cine-tagline">${escapeHTML(settings.tagline)}</p>
        </div>
      </div>
      <button type="button" class="kma-cine-skip" id="kma-cine-skip-btn">${escapeHTML(tr('cine.skip'))}</button>
    `;

    document.body.appendChild(overlay);

    let dismissed = false;
    let autoTimer = null;

    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      if (autoTimer) clearTimeout(autoTimer);
      document.removeEventListener('keydown', onKeyDown);
      overlay.classList.add('is-leaving');
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      setTimeout(() => {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, prefersReduced ? 180 : 780);
    }

    function onKeyDown(ev) {
      if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') {
        dismissIntro();
      }
    }

    const skipBtn = document.getElementById('kma-cine-skip-btn');
    if (skipBtn) skipBtn.addEventListener('click', dismissIntro);
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) dismissIntro();
    });
    document.addEventListener('keydown', onKeyDown);

    autoTimer = setTimeout(dismissIntro, prefersReduced ? 1100 : 2900);
  }

  function initCinematicIntro() {
    const isAdminPage = /\/admin(\/|$)/i.test(window.location.pathname.replace(/\\/g, '/'));
    if (isAdminPage) return;

    // Mark internal page-to-page clicks so browsing between subpages does not replay the splash
    document.addEventListener('click', (ev) => {
      const link = ev.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || link.target === '_blank' || /^(mailto:|tel:|https?:)/i.test(href)) {
        return;
      }
      try {
        sessionStorage.setItem('kma_internal_nav', '1');
      } catch (e) {}
    });

    let cameFromInternalLink = false;
    let alreadySeen = false;
    try {
      cameFromInternalLink = sessionStorage.getItem('kma_internal_nav') === '1';
      sessionStorage.removeItem('kma_internal_nav');
      alreadySeen = sessionStorage.getItem('kma_intro_seen') === '1';
    } catch (e) {}

    if (cameFromInternalLink) return;

    let navType = 'navigate';
    try {
      const entries = global.performance && global.performance.getEntriesByType && global.performance.getEntriesByType('navigation');
      if (entries && entries[0] && entries[0].type) navType = entries[0].type;
    } catch (e) {}

    const page = getCurrentPageName();
    const isHomePage = page === '' || page === 'index.html';

    if (!alreadySeen || (isHomePage && navType === 'reload')) {
      try {
        sessionStorage.setItem('kma_intro_seen', '1');
      } catch (e) {}
      showCinematicIntro();
    }
  }

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
  });

  // Sync live updates across browser tabs when Admin updates LocalStorage
  window.addEventListener('storage', () => {
    renderSharedChrome();
    if (global.KMAI18n) global.KMAI18n.applyTranslations();
    hydrateSettingsPlaceholders();
  });

  KMAUI.escapeHTML = escapeHTML;
  KMAUI.formatDate = formatDate;
  KMAUI.showToast = showToast;
  KMAUI.buildWhatsAppUrl = buildWhatsAppUrl;
  KMAUI.getLocalizedSettings = getLocalizedSettings;
  KMAUI.renderSharedChrome = renderSharedChrome;
  KMAUI.initBeforeAfterSliders = initBeforeAfterSliders;
  KMAUI.hydrateSettingsPlaceholders = hydrateSettingsPlaceholders;
  KMAUI.playCinematicIntro = showCinematicIntro;

  initCinematicIntro();

  document.addEventListener('DOMContentLoaded', () => {
    renderSharedChrome();
    if (global.KMAI18n) global.KMAI18n.applyTranslations();
    hydrateSettingsPlaceholders();
  });

  global.KMAUI = KMAUI;
})(window);
