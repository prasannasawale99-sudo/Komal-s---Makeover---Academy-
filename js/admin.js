/**
 * Komal's Makeover Academy - Admin Login & Dashboard Controller
 * Handles Admin Auth, Password Change, Overview Analytics, CRUD for Courses,
 * Services, Students, Bookings, Gallery, Enquiries, Reviews, Settings, and CSV/JSON Export.
 */

(function (global) {
  'use strict';

  function e(str) {
    return KMAUI.escapeHTML(str);
  }

  function tr(key, vars) {
    return global.KMAI18n ? global.KMAI18n.t(key, vars) : key;
  }

  function locVal(val) {
    return global.KMAI18n ? global.KMAI18n.translateValue(val) : val;
  }

  /* ========================================================================
     Admin Login Page
     ======================================================================== */
  function initLoginPage() {
    const loginForm = document.getElementById('admin-login-form');
    if (!loginForm) return;

    if (KMAStorage.getAdminSession()) {
      window.location.href = 'dashboard.html';
      return;
    }

    const langSlot = document.getElementById('login-lang-switcher-slot');
    if (langSlot && global.KMAI18n) {
      langSlot.innerHTML = global.KMAI18n.buildLanguageSwitcherHTML();
    }

    const userInput = document.getElementById('login-username');
    const passInput = document.getElementById('login-password');
    const errBox = document.getElementById('login-error');
    const togglePassBtn = document.getElementById('toggle-login-pass');
    const fillDemoBtn = document.getElementById('fill-demo-creds');

    function syncShowHideText() {
      if (!togglePassBtn || !passInput) return;
      const isPass = passInput.type === 'password';
      togglePassBtn.textContent = isPass ? tr('common.show') : tr('common.hide');
    }

    if (togglePassBtn && passInput) {
      togglePassBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        syncShowHideText();
      });
    }

    document.addEventListener('kma:langchange', syncShowHideText);

    if (fillDemoBtn && userInput && passInput) {
      fillDemoBtn.addEventListener('click', () => {
        userInput.value = 'admin';
        passInput.value = 'Komal@2026';
        errBox.style.display = 'none';
      });
    }

    loginForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const res = KMAStorage.loginAdmin(userInput.value, passInput.value);
      if (!res.ok) {
        errBox.textContent = res.error;
        errBox.style.display = 'block';
        return;
      }
      window.location.href = 'dashboard.html';
    });
  }

  /* ========================================================================
     Admin Dashboard
     ======================================================================== */
  function initDashboardPage() {
    const appRoot = document.getElementById('admin-dashboard-root');
    if (!appRoot) return;

    const session = KMAStorage.getAdminSession();
    if (!session) {
      window.location.href = 'login.html';
      return;
    }

    // Apply saved theme
    document.documentElement.setAttribute('data-theme', KMAStorage.getTheme());

    const panelTitleEl = document.getElementById('admin-panel-title');
    const sidebar = document.getElementById('admin-sidebar');
    const sidebarToggle = document.getElementById('admin-sidebar-toggle');
    const themeToggle = document.getElementById('admin-theme-toggle');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const storageMeter = document.getElementById('storage-usage-badge');

    const modal = document.getElementById('admin-modal');
    const modalTitle = document.getElementById('admin-modal-title');
    const modalBody = document.getElementById('admin-modal-body');
    const modalClose = document.getElementById('admin-modal-close');

    if (modalClose) {
      modalClose.addEventListener('click', () => modal.classList.remove('open'));
    }
    if (modal) {
      modal.addEventListener('click', (ev) => {
        if (ev.target === modal) modal.classList.remove('open');
      });
    }

    function openModal(title, html) {
      modalTitle.textContent = title;
      modalBody.innerHTML = html;
      modal.classList.add('open');
    }

    function closeModal() {
      modal.classList.remove('open');
    }

    if (sidebarToggle && sidebar) {
      sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }

    if (themeToggle) {
      const syncThemeBtn = () => {
        themeToggle.textContent = KMAStorage.getTheme() === 'dark' ? tr('common.lightMode') : tr('common.darkMode');
      };
      syncThemeBtn();
      document.addEventListener('kma:langchange', syncThemeBtn);
      themeToggle.addEventListener('click', () => {
        const next = KMAStorage.getTheme() === 'dark' ? 'light' : 'dark';
        KMAStorage.setTheme(next);
        syncThemeBtn();
      });
    }

    const adminLangSlot = document.getElementById('admin-lang-switcher-slot');
    if (adminLangSlot && global.KMAI18n) {
      adminLangSlot.innerHTML = global.KMAI18n.buildLanguageSwitcherHTML();
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        KMAStorage.logoutAdmin();
        window.location.href = 'login.html';
      });
    }

    // Update LocalStorage footprint meter
    function updateStorageMeter() {
      if (!storageMeter) return;
      let totalChars = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('kma_')) {
          totalChars += (localStorage.getItem(k) || '').length;
        }
      }
      const kb = (totalChars * 2 / 1024).toFixed(1);
      storageMeter.textContent = `LocalStorage: ${kb} KB`;
    }

    // Update Brand in Sidebar
    function syncAdminBrand() {
      const settings = KMAUI.getLocalizedSettings ? KMAUI.getLocalizedSettings() : KMAStorage.getSettings();
      const logoImg = document.getElementById('admin-brand-logo');
      const brandName = document.getElementById('admin-brand-name');
      if (logoImg) logoImg.src = KMAStorage.resolveAssetPath('images/logo.png');
      if (brandName) brandName.textContent = settings.academyName;
    }

    // Panel Navigation
    const panelTitleKeys = {
      overview: 'admin.panelOverview',
      courses: 'admin.panelCourses',
      students: 'admin.panelStudents',
      bookings: 'admin.panelBookings',
      services: 'admin.panelServices',
      gallery: 'admin.panelGallery',
      enquiries: 'admin.panelEnquiries',
      reviews: 'admin.panelReviews',
      settings: 'admin.panelSettings',
      export: 'admin.panelExport'
    };
    let currentPanelId = 'overview';

    function switchPanel(panelId) {
      currentPanelId = panelId || 'overview';
      document.querySelectorAll('.sidebar-btn[data-panel]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-panel') === currentPanelId);
      });
      document.querySelectorAll('.admin-panel').forEach(p => {
        p.classList.toggle('active', p.id === `panel-${currentPanelId}`);
      });
      if (panelTitleEl) {
        const titleKey = panelTitleKeys[currentPanelId];
        panelTitleEl.textContent = titleKey ? tr(titleKey) : tr('admin.dashboardSub');
      }
      if (sidebar) sidebar.classList.remove('open');
      renderActivePanel(currentPanelId);
    }

    document.querySelectorAll('.sidebar-btn[data-panel]').forEach(btn => {
      btn.addEventListener('click', () => switchPanel(btn.getAttribute('data-panel')));
    });

    function updateSidebarCounts() {
      const counts = {
        courses: KMAStorage.getCourses().length,
        students: KMAStorage.getStudents().length,
        bookings: KMAStorage.getBookings().length,
        services: KMAStorage.getServices().length,
        gallery: KMAStorage.getGallery().length,
        enquiries: KMAStorage.getEnquiries().length,
        reviews: KMAStorage.getReviews().length
      };
      Object.keys(counts).forEach(key => {
        const el = document.getElementById(`cnt-${key}`);
        if (el) el.textContent = counts[key];
      });
      updateStorageMeter();
    }

    function statusBadge(status) {
      const s = String(status || '');
      let cls = 'badge-info';
      if (['Confirmed', 'Approved', 'Completed', 'Resolved'].includes(s)) cls = 'badge-success';
      else if (['Pending', 'Pending Verification', 'Cancellation Requested', 'New'].includes(s)) cls = 'badge-warning';
      else if (['Rejected', 'Cancelled'].includes(s)) cls = 'badge-danger';
      return `<span class="badge ${cls}">${e(locVal(s))}</span>`;
    }

    /* ----------------------------------------------------------------------
       1. Dashboard Overview
       ---------------------------------------------------------------------- */
    function renderOverview() {
      const courses = KMAStorage.getCourses();
      const services = KMAStorage.getServices();
      const students = KMAStorage.getStudents();
      const bookings = KMAStorage.getBookings();
      const enquiries = KMAStorage.getEnquiries();
      const reviews = KMAStorage.getReviews();

      const pendingBookings = bookings.filter(b => b.status === 'Pending' || b.status === 'Cancellation Requested').length;
      const newEnquiries = enquiries.filter(q => q.status === 'New').length;
      const confirmedStudents = students.filter(st => st.status === 'Confirmed').length;

      document.getElementById('kpi-cards').innerHTML = `
        <div class="kpi-card">
          <div>
            <div class="kpi-label">${e(tr('admin.kpiCoursesServices'))}</div>
            <div class="kpi-value">${courses.length + services.length}</div>
            <div class="kpi-sub">${e(tr('admin.kpiCoursesSub', { courses: courses.length, services: services.length }))}</div>
          </div>
          <div class="kpi-icon">✦</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">${e(tr('admin.kpiStudents'))}</div>
            <div class="kpi-value">${students.length}</div>
            <div class="kpi-sub">${e(tr('admin.kpiStudentsSub', { confirmed: confirmedStudents }))}</div>
          </div>
          <div class="kpi-icon">🎓</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">${e(tr('admin.kpiBookings'))}</div>
            <div class="kpi-value">${bookings.length}</div>
            <div class="kpi-sub">${e(tr('admin.kpiBookingsSub', { pending: pendingBookings }))}</div>
          </div>
          <div class="kpi-icon">📅</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">${e(tr('admin.kpiEnqRev'))}</div>
            <div class="kpi-value">${enquiries.length} / ${reviews.length}</div>
            <div class="kpi-sub">${e(tr('admin.kpiEnqSub', { unread: newEnquiries }))}</div>
          </div>
          <div class="kpi-icon">★</div>
        </div>
      `;

      // Recent Bookings Quick Table
      document.getElementById('ov-recent-bookings').innerHTML = bookings.slice(0, 5).map(b => `
        <tr>
          <td><strong>${e(b.id)}</strong></td>
          <td>${e(b.customerName)}<br><small style="color:var(--text-muted);">${e(b.mobile)}</small></td>
          <td>${e(b.serviceName)}</td>
          <td>${e(b.date)}<br><small>${e(locVal(b.time))}</small></td>
          <td>${statusBadge(b.status)}</td>
          <td>
            <div class="action-row">
              ${b.status !== 'Approved' && b.status !== 'Cancelled' ? `<button type="button" class="btn-xs approve js-ov-approve" data-id="${e(b.id)}">${e(tr('admin.btnApprove'))}</button>` : ''}
              ${b.status !== 'Rejected' && b.status !== 'Cancelled' ? `<button type="button" class="btn-xs reject js-ov-reject" data-id="${e(b.id)}">${e(tr('admin.btnReject'))}</button>` : ''}
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="6">No bookings yet.</td></tr>';

      // Recent Students Quick Table
      document.getElementById('ov-recent-students').innerHTML = students.slice(0, 5).map(s => `
        <tr>
          <td><strong>${e(s.id)}</strong></td>
          <td>${e(s.fullName)}</td>
          <td>${e(s.courseName)}</td>
          <td><span class="badge badge-gold">${e(locVal(s.paymentMethod || 'Not Specified'))}</span></td>
          <td>${statusBadge(s.status)}</td>
        </tr>
      `).join('') || '<tr><td colspan="5">No student admissions yet.</td></tr>';
    }

    /* ----------------------------------------------------------------------
       2. Manage Courses
       ---------------------------------------------------------------------- */
    function renderCoursesPanel() {
      const q = (document.getElementById('admin-course-search')?.value || '').trim().toLowerCase();
      let list = KMAStorage.getCourses();
      if (q) {
        list = list.filter(c => (c.name + ' ' + c.category + ' ' + c.duration).toLowerCase().includes(q));
      }

      document.getElementById('admin-courses-tbody').innerHTML = list.map(c => `
        <tr>
          <td><img src="${e(KMAStorage.resolveAssetPath(c.image))}" alt="${e(c.name)}" class="thumb-sm" /></td>
          <td><strong>${e(c.name)}</strong><br><small style="color:var(--text-muted);">${e(c.level || '')}</small></td>
          <td><span class="badge badge-pink">${e(locVal(c.category))}</span></td>
          <td>${e(c.duration)}</td>
          <td>${e(c.batch || tr('common.flexible'))}</td>
          <td>${c.featured ? `<span class="badge badge-gold">${e(tr('admin.badgeFeatured'))}</span>` : e(tr('admin.badgeStandard'))}</td>
          <td>
            <div class="action-row">
              <button type="button" class="btn-xs gold js-edit-course" data-id="${e(c.id)}">${e(tr('common.edit'))}</button>
              <button type="button" class="btn-xs reject js-del-course" data-id="${e(c.id)}">${e(tr('common.delete'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="7">No courses match your search.</td></tr>';
    }

    function openCourseEditor(courseId) {
      const existing = courseId ? KMAStorage.getCourseById(courseId) : null;
      const c = existing || {
        id: '',
        name: '',
        category: 'Pro Artistry',
        level: 'Beginner to Pro',
        duration: '4 Weeks',
        batch: 'Morning Batch',
        seats: 12,
        featured: false,
        certificate: 'Certified Academy Diploma',
        kitIncluded: 'Practice Tools Included',
        image: 'images/courses/professional-makeup.jpg',
        description: '',
        highlights: []
      };

      openModal(existing ? `Edit Course: ${c.name}` : 'Add New Makeup Course', `
        <form id="course-editor-form" class="form-grid">
          <input type="hidden" id="cf-id" value="${e(c.id)}" />
          <div class="form-group full">
            <label>Course Name *</label>
            <input type="text" id="cf-name" class="form-control" value="${e(c.name)}" required />
          </div>
          <div class="form-group">
            <label>Category *</label>
            <input type="text" id="cf-category" class="form-control" value="${e(c.category)}" required />
          </div>
          <div class="form-group">
            <label>Skill Level</label>
            <input type="text" id="cf-level" class="form-control" value="${e(c.level)}" />
          </div>
          <div class="form-group">
            <label>Duration *</label>
            <input type="text" id="cf-duration" class="form-control" value="${e(c.duration)}" placeholder="e.g. 8 Weeks" required />
          </div>
          <div class="form-group">
            <label>Batch Schedule</label>
            <input type="text" id="cf-batch" class="form-control" value="${e(c.batch)}" />
          </div>
          <div class="form-group full">
            <label>Certificate Name</label>
            <input type="text" id="cf-cert" class="form-control" value="${e(c.certificate)}" />
          </div>
          <div class="form-group full">
            <label>Kit / Bonus Included</label>
            <input type="text" id="cf-kit" class="form-control" value="${e(c.kitIncluded || '')}" />
          </div>
          <div class="form-group full">
            <label>Course Description *</label>
            <textarea id="cf-desc" class="form-control" rows="3" required>${e(c.description)}</textarea>
          </div>
          <div class="form-group full">
            <label>Syllabus Highlights (One per line)</label>
            <textarea id="cf-highlights" class="form-control" rows="4">${e((c.highlights || []).join('\n'))}</textarea>
          </div>
          <div class="form-group full">
            <label>Course Image Path / URL</label>
            <input type="text" id="cf-image" class="form-control" value="${e(c.image)}" />
            <label style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-muted);">Or Upload Image File (saved compressed to LocalStorage):</label>
            <input type="file" id="cf-image-file" accept="image/*" class="form-control" />
            <img id="cf-image-preview" src="${e(KMAStorage.resolveAssetPath(c.image))}" class="upload-preview" alt="Preview" />
          </div>
          <div class="form-group full" style="flex-direction:row;align-items:center;gap:0.6rem;">
            <input type="checkbox" id="cf-featured" ${c.featured ? 'checked' : ''} />
            <label for="cf-featured" style="margin:0;">Feature this course on Homepage</label>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.75rem;">
            <button type="button" class="btn btn-outline btn-sm" id="cf-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save Course</button>
          </div>
        </form>
      `);

      const fileInput = document.getElementById('cf-image-file');
      const urlInput = document.getElementById('cf-image');
      const preview = document.getElementById('cf-image-preview');

      fileInput.addEventListener('change', async () => {
        if (!fileInput.files[0]) return;
        try {
          const dataUrl = await KMAStorage.compressImageFile(fileInput.files[0], 800, 0.78);
          urlInput.value = dataUrl;
          preview.src = dataUrl;
        } catch (err) {
          KMAUI.showToast(err.message, 'error');
        }
      });

      urlInput.addEventListener('input', () => {
        preview.src = KMAStorage.resolveAssetPath(urlInput.value);
      });

      document.getElementById('cf-cancel').addEventListener('click', closeModal);
      document.getElementById('course-editor-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const highlightsRaw = document.getElementById('cf-highlights').value;
        const payload = {
          id: document.getElementById('cf-id').value || undefined,
          name: document.getElementById('cf-name').value.trim(),
          category: document.getElementById('cf-category').value.trim(),
          level: document.getElementById('cf-level').value.trim(),
          duration: document.getElementById('cf-duration').value.trim(),
          batch: document.getElementById('cf-batch').value.trim(),
          certificate: document.getElementById('cf-cert').value.trim(),
          kitIncluded: document.getElementById('cf-kit').value.trim(),
          description: document.getElementById('cf-desc').value.trim(),
          highlights: highlightsRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean),
          image: urlInput.value.trim() || 'images/courses/professional-makeup.jpg',
          featured: document.getElementById('cf-featured').checked
        };
        const res = KMAStorage.upsertCourse(payload);
        if (!res.ok) {
          KMAUI.showToast(res.error, 'error');
          return;
        }
        KMAUI.showToast(`Course "${payload.name}" saved!`);
        closeModal();
        updateSidebarCounts();
        renderCoursesPanel();
      });
    }

    /* ----------------------------------------------------------------------
       3. Manage Students
       ---------------------------------------------------------------------- */
    function renderStudentsPanel() {
      const q = (document.getElementById('admin-student-search')?.value || '').trim().toLowerCase();
      let list = KMAStorage.getStudents();
      if (q) {
        list = list.filter(s => (s.id + ' ' + s.fullName + ' ' + s.phone + ' ' + s.courseName + ' ' + (s.paymentMethod || '')).toLowerCase().includes(q));
      }

      document.getElementById('admin-students-tbody').innerHTML = list.map(s => `
        <tr>
          <td><strong>${e(s.id)}</strong></td>
          <td><strong>${e(s.fullName)}</strong><br><small style="color:var(--text-muted);">${e(s.email || '')}</small></td>
          <td>${e(s.phone)}<br><small style="color:var(--text-muted);">${e(s.city || '')}</small></td>
          <td>${e(s.courseName)}<br><small style="color:var(--pink-primary);font-weight:600;">${e(s.courseDuration || '')}</small></td>
          <td>${e(locVal(s.batchPreference))}</td>
          <td>
            <span class="badge badge-gold">${e(locVal(s.paymentMethod || 'Not Specified'))}</span>
            ${s.paymentRef ? `<br><small style="color:var(--text-muted);">Ref: ${e(s.paymentRef)}</small>` : ''}
          </td>
          <td>${statusBadge(s.status)}<br><small style="color:var(--text-muted);">${e(locVal(s.certificateStatus || ''))}</small></td>
          <td>
            <div class="action-row">
              <button type="button" class="btn-xs gold js-view-student" data-id="${e(s.id)}">${e(tr('common.details'))}</button>
              <button type="button" class="btn-xs approve js-confirm-student" data-id="${e(s.id)}">${e(tr('admin.btnConfirm'))}</button>
              <button type="button" class="btn-xs js-cert-student" data-id="${e(s.id)}">${e(tr('admin.btnIssueCert'))}</button>
              <button type="button" class="btn-xs reject js-del-student" data-id="${e(s.id)}">${e(tr('common.delete'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="8">No student admissions found.</td></tr>';
    }

    function openStudentDetailsModal(id) {
      const s = KMAStorage.getStudents().find(st => st.id === id);
      if (!s) return;
      openModal(`Admission Record: ${s.id}`, `
        <div class="receipt-card" style="box-shadow:none;">
          <div class="receipt-header">
            <div>
              <div style="font-size:0.75rem;color:var(--text-muted);text-transform:uppercase;">Student Admission Slip</div>
              <h3 class="font-display" style="font-size:1.7rem;">${e(s.fullName)}</h3>
            </div>
            ${statusBadge(s.status)}
          </div>
          <div class="receipt-grid">
            <div class="receipt-item"><span>Admission ID</span><strong>${e(s.id)}</strong></div>
            <div class="receipt-item"><span>Mobile / WhatsApp</span><strong>${e(s.phone)}</strong></div>
            <div class="receipt-item"><span>Email</span><strong>${e(s.email || '—')}</strong></div>
            <div class="receipt-item"><span>City</span><strong>${e(s.city || '—')}</strong></div>
            <div class="receipt-item"><span>Course Enrolled</span><strong>${e(s.courseName)}</strong></div>
            <div class="receipt-item"><span>Duration</span><strong>${e(s.courseDuration || '—')}</strong></div>
            <div class="receipt-item"><span>Batch Preference</span><strong>${e(s.batchPreference)}</strong></div>
            <div class="receipt-item"><span>Payment Method</span><strong>${e(s.paymentMethod || 'Not Specified')}</strong></div>
            <div class="receipt-item"><span>Transaction Ref</span><strong>${e(s.paymentRef || '—')}</strong></div>
            <div class="receipt-item"><span>Experience Level</span><strong>${e(s.experience || 'Beginner')}</strong></div>
            <div class="receipt-item"><span>Date of Birth</span><strong>${e(s.dob || '—')}</strong></div>
            <div class="receipt-item"><span>Certificate Status</span><strong>${e(s.certificateStatus || 'Enrolled')}</strong></div>
          </div>
          ${s.notes ? `<p style="margin-top:1rem;font-size:0.88rem;color:var(--text-secondary);"><strong>Notes:</strong> ${e(s.notes)}</p>` : ''}
          <div class="no-print" style="display:flex;gap:0.65rem;flex-wrap:wrap;margin-top:1.35rem;">
            <button type="button" class="btn btn-gold btn-sm" onclick="window.print()">Print Admission Details</button>
            <a href="${KMAUI.buildWhatsAppUrl(`Hello ${s.fullName}, regarding your admission (${s.id}) for ${s.courseName} at Komal's Makeover Academy:`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Message Student on WhatsApp</a>
          </div>
        </div>
      `);
    }

    /* ----------------------------------------------------------------------
       4. Manage Bookings
       ---------------------------------------------------------------------- */
    function renderBookingsPanel() {
      const statusFilter = document.getElementById('admin-booking-filter')?.value || 'All';
      let list = KMAStorage.getBookings();
      if (statusFilter !== 'All') {
        list = list.filter(b => b.status === statusFilter);
      }

      document.getElementById('admin-bookings-tbody').innerHTML = list.map(b => `
        <tr>
          <td><strong>${e(b.id)}</strong><br><small style="color:var(--text-muted);">${KMAUI.formatDate(b.createdAt)}</small></td>
          <td><strong>${e(b.customerName)}</strong><br><small>${e(b.mobile)}</small></td>
          <td>${e(b.serviceName)}</td>
          <td>${e(b.date)}<br><small>${e(locVal(b.time))} • ${e(locVal(b.venueType || 'At Studio'))}</small></td>
          <td>
            ${statusBadge(b.status)}
            ${b.cancellationReason ? `<div style="font-size:0.76rem;color:var(--danger);margin-top:4px;">Reason: ${e(b.cancellationReason)}</div>` : ''}
          </td>
          <td>
            <div class="action-row">
              <button type="button" class="btn-xs approve js-bk-status" data-id="${e(b.id)}" data-status="Approved">${e(tr('admin.btnApprove'))}</button>
              <button type="button" class="btn-xs reject js-bk-status" data-id="${e(b.id)}" data-status="Rejected">${e(tr('admin.btnReject'))}</button>
              ${b.status === 'Cancellation Requested' ? `<button type="button" class="btn-xs gold js-bk-status" data-id="${e(b.id)}" data-status="Cancelled">${e(tr('admin.btnConfirmCancel'))}</button>` : ''}
              <button type="button" class="btn-xs js-bk-status" data-id="${e(b.id)}" data-status="Completed">${e(tr('admin.btnComplete'))}</button>
              <button type="button" class="btn-xs js-bk-download" data-id="${e(b.id)}">${e(tr('common.download'))}</button>
              <button type="button" class="btn-xs reject js-bk-del" data-id="${e(b.id)}">${e(tr('common.delete'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="6">No appointment bookings match this filter.</td></tr>';
    }

    /* ----------------------------------------------------------------------
       5. Manage Services
       ---------------------------------------------------------------------- */
    function renderServicesPanel() {
      const list = KMAStorage.getServices();
      document.getElementById('admin-services-tbody').innerHTML = list.map(s => `
        <tr>
          <td><img src="${e(KMAStorage.resolveAssetPath(s.image))}" alt="${e(s.name)}" class="thumb-sm" /></td>
          <td><strong>${e(s.name)}</strong></td>
          <td>${e(s.duration)}</td>
          <td><span class="badge badge-pink">${e(locVal(s.category))}</span></td>
          <td>${s.featured ? `<span class="badge badge-gold">${e(tr('admin.badgeFeatured'))}</span>` : e(tr('admin.badgeStandard'))}</td>
          <td>
            <div class="action-row">
              <button type="button" class="btn-xs gold js-edit-service" data-id="${e(s.id)}">${e(tr('common.edit'))}</button>
              <button type="button" class="btn-xs reject js-del-service" data-id="${e(s.id)}">${e(tr('common.remove'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="6">No makeup services configured.</td></tr>';
    }

    function openServiceEditor(serviceId) {
      const existing = serviceId ? KMAStorage.getServiceById(serviceId) : null;
      const s = existing || {
        id: '',
        name: '',
        category: 'Bridal',
        duration: '2 Hours',
        featured: false,
        image: 'images/services/bridal-service.jpg',
        description: '',
        inclusions: []
      };

      openModal(existing ? `Edit Service: ${s.name}` : 'Add Makeup Service', `
        <form id="service-editor-form" class="form-grid">
          <input type="hidden" id="sf-id" value="${e(s.id)}" />
          <div class="form-group full">
            <label>Service Name *</label>
            <input type="text" id="sf-name" class="form-control" value="${e(s.name)}" required />
          </div>
          <div class="form-group">
            <label>Category *</label>
            <input type="text" id="sf-cat" class="form-control" value="${e(s.category)}" required />
          </div>
          <div class="form-group">
            <label>Duration *</label>
            <input type="text" id="sf-dur" class="form-control" value="${e(s.duration)}" required />
          </div>
          <div class="form-group full" style="justify-content:flex-end;">
            <label style="display:flex;align-items:center;gap:0.5rem;">
              <input type="checkbox" id="sf-featured" ${s.featured ? 'checked' : ''} /> Feature on Homepage
            </label>
          </div>
          <div class="form-group full">
            <label>Description *</label>
            <textarea id="sf-desc" class="form-control" rows="3" required>${e(s.description)}</textarea>
          </div>
          <div class="form-group full">
            <label>Inclusions (One per line)</label>
            <textarea id="sf-inc" class="form-control" rows="3">${e((s.inclusions || []).join('\n'))}</textarea>
          </div>
          <div class="form-group full">
            <label>Service Image Path / URL</label>
            <input type="text" id="sf-image" class="form-control" value="${e(s.image)}" />
            <input type="file" id="sf-image-file" accept="image/*" class="form-control" style="margin-top:0.5rem;" />
            <img id="sf-image-preview" src="${e(KMAStorage.resolveAssetPath(s.image))}" class="upload-preview" alt="Preview" />
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.75rem;">
            <button type="button" class="btn btn-outline btn-sm" id="sf-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save Service</button>
          </div>
        </form>
      `);

      const fileInput = document.getElementById('sf-image-file');
      const urlInput = document.getElementById('sf-image');
      const preview = document.getElementById('sf-image-preview');

      fileInput.addEventListener('change', async () => {
        if (!fileInput.files[0]) return;
        try {
          const dataUrl = await KMAStorage.compressImageFile(fileInput.files[0], 800, 0.78);
          urlInput.value = dataUrl;
          preview.src = dataUrl;
        } catch (err) {
          KMAUI.showToast(err.message, 'error');
        }
      });

      urlInput.addEventListener('input', () => {
        preview.src = KMAStorage.resolveAssetPath(urlInput.value);
      });

      document.getElementById('sf-cancel').addEventListener('click', closeModal);
      document.getElementById('service-editor-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const payload = {
          id: document.getElementById('sf-id').value || undefined,
          name: document.getElementById('sf-name').value.trim(),
          category: document.getElementById('sf-cat').value.trim(),
          duration: document.getElementById('sf-dur').value.trim(),
          featured: document.getElementById('sf-featured').checked,
          description: document.getElementById('sf-desc').value.trim(),
          inclusions: document.getElementById('sf-inc').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
          image: urlInput.value.trim() || 'images/services/bridal-service.jpg'
        };
        const res = KMAStorage.upsertService(payload);
        if (!res.ok) {
          KMAUI.showToast(res.error, 'error');
          return;
        }
        KMAUI.showToast(`Service "${payload.name}" saved!`);
        closeModal();
        updateSidebarCounts();
        renderServicesPanel();
      });
    }

    /* ----------------------------------------------------------------------
       6. Manage Gallery
       ---------------------------------------------------------------------- */
    function renderGalleryPanel() {
      const filterCat = document.getElementById('admin-gallery-filter')?.value || 'All';
      let list = KMAStorage.getGallery();
      if (filterCat !== 'All') {
        list = list.filter(g => g.category === filterCat);
      }
      document.getElementById('admin-gallery-grid').innerHTML = list.map(g => `
        <div class="gallery-admin-item">
          <img src="${e(KMAStorage.resolveAssetPath(g.afterImage || g.image))}" alt="${e(g.title)}" />
          <div class="gallery-admin-body">
            <span class="badge badge-pink">${e(locVal(g.category))}</span>
            <h4 class="font-display" style="font-size:1.2rem;margin:0.4rem 0 0.25rem;">${e(g.title)}</h4>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.65rem;">${e(g.artist || '')} • ${e(g.createdAt || '')}</p>
            <button type="button" class="btn-xs reject js-del-gallery" data-id="${e(g.id)}">${e(tr('common.remove'))}</button>
          </div>
        </div>
      `).join('') || `<p>${e(tr('gallery.emptyCategory'))}</p>`;
    }

    function openGalleryUploader() {
      openModal('Upload Gallery Image', `
        <form id="gallery-upload-form" class="form-grid">
          <div class="form-group full">
            <label>Title *</label>
            <input type="text" id="gf-title" class="form-control" placeholder="e.g. Royal Pastel Bridal Look" required />
          </div>
          <div class="form-group">
            <label>Category *</label>
            <select id="gf-cat" class="form-control">
              <option value="Bridal Portfolio">Bridal Portfolio</option>
              <option value="Before & After">Before &amp; After</option>
              <option value="Student Work">Student Work</option>
            </select>
          </div>
          <div class="form-group">
            <label>Artist / Student Name</label>
            <input type="text" id="gf-artist" class="form-control" value="Vaishail Dhokane" />
          </div>
          <div class="form-group full">
            <label>Caption</label>
            <input type="text" id="gf-caption" class="form-control" placeholder="Short description of the look or technique" />
          </div>
          <div class="form-group full" id="gf-single-group">
            <label>Upload Image (or paste URL) *</label>
            <input type="file" id="gf-main-file" accept="image/*" class="form-control" />
            <input type="text" id="gf-main-url" class="form-control" placeholder="Or enter image URL / images/gallery/..." style="margin-top:0.5rem;" />
            <img id="gf-main-preview" class="upload-preview" style="display:none;" alt="Preview" />
          </div>
          <div class="form-group full" id="gf-before-group" style="display:none;">
            <label>Before Makeover Image (Upload or URL) *</label>
            <input type="file" id="gf-before-file" accept="image/*" class="form-control" />
            <input type="text" id="gf-before-url" class="form-control" placeholder="Before image URL" style="margin-top:0.5rem;" />
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.75rem;">
            <button type="button" class="btn btn-outline btn-sm" id="gf-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Add to Gallery</button>
          </div>
        </form>
      `);

      const catSelect = document.getElementById('gf-cat');
      const beforeGroup = document.getElementById('gf-before-group');
      const mainFile = document.getElementById('gf-main-file');
      const mainUrl = document.getElementById('gf-main-url');
      const mainPreview = document.getElementById('gf-main-preview');
      const beforeFile = document.getElementById('gf-before-file');
      const beforeUrl = document.getElementById('gf-before-url');

      catSelect.addEventListener('change', () => {
        beforeGroup.style.display = catSelect.value === 'Before & After' ? 'flex' : 'none';
      });

      mainFile.addEventListener('change', async () => {
        if (!mainFile.files[0]) return;
        try {
          const dataUrl = await KMAStorage.compressImageFile(mainFile.files[0], 850, 0.75);
          mainUrl.value = dataUrl;
          mainPreview.src = dataUrl;
          mainPreview.style.display = 'block';
        } catch (err) {
          KMAUI.showToast(err.message, 'error');
        }
      });

      beforeFile.addEventListener('change', async () => {
        if (!beforeFile.files[0]) return;
        try {
          const dataUrl = await KMAStorage.compressImageFile(beforeFile.files[0], 850, 0.75);
          beforeUrl.value = dataUrl;
        } catch (err) {
          KMAUI.showToast(err.message, 'error');
        }
      });

      document.getElementById('gf-cancel').addEventListener('click', closeModal);
      document.getElementById('gallery-upload-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const cat = catSelect.value;
        const imgVal = mainUrl.value.trim();
        if (!imgVal) {
          KMAUI.showToast('Please upload an image or provide an image URL.', 'error');
          return;
        }
        const item = {
          title: document.getElementById('gf-title').value.trim(),
          category: cat,
          artist: document.getElementById('gf-artist').value.trim(),
          caption: document.getElementById('gf-caption').value.trim(),
          image: imgVal
        };
        if (cat === 'Before & After') {
          item.afterImage = imgVal;
          item.beforeImage = beforeUrl.value.trim() || imgVal;
        }
        const res = KMAStorage.addGalleryItem(item);
        if (!res.ok) {
          KMAUI.showToast(res.error, 'error');
          return;
        }
        KMAUI.showToast('Gallery item added!');
        closeModal();
        updateSidebarCounts();
        renderGalleryPanel();
      });
    }

    /* ----------------------------------------------------------------------
       7. Manage Enquiries
       ---------------------------------------------------------------------- */
    function renderEnquiriesPanel() {
      const list = KMAStorage.getEnquiries();
      document.getElementById('admin-enquiries-tbody').innerHTML = list.map(q => `
        <tr>
          <td><strong>${e(q.id)}</strong><br><small>${KMAUI.formatDate(q.createdAt)}</small></td>
          <td><strong>${e(q.name)}</strong><br><small>${e(q.phone)} • ${e(q.email || '')}</small></td>
          <td><span class="badge badge-pink">${e(q.interest)}</span></td>
          <td style="max-width:280px;">${e(q.message)}</td>
          <td>${statusBadge(q.status)}</td>
          <td>
            <div class="action-row">
              <a href="${KMAUI.buildWhatsAppUrl(`Hello ${q.name}, thank you for contacting Komal's Makeover Academy regarding ${q.interest}.`)}" target="_blank" rel="noopener" class="btn-xs approve">${e(tr('services.whatsappBtn'))}</a>
              <button type="button" class="btn-xs gold js-enq-status" data-id="${e(q.id)}" data-status="Contacted">${e(tr('admin.btnContacted'))}</button>
              <button type="button" class="btn-xs js-enq-status" data-id="${e(q.id)}" data-status="Resolved">${e(tr('admin.btnResolved'))}</button>
              <button type="button" class="btn-xs reject js-enq-del" data-id="${e(q.id)}">${e(tr('common.delete'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="6">No customer enquiries yet.</td></tr>';
    }

    /* ----------------------------------------------------------------------
       8. Manage Reviews
       ---------------------------------------------------------------------- */
    function renderReviewsPanel() {
      const list = KMAStorage.getReviews();
      document.getElementById('admin-reviews-tbody').innerHTML = list.map(r => `
        <tr>
          <td><strong>${e(r.name)}</strong><br><small style="color:var(--text-muted);">${e(r.role)}</small></td>
          <td><span class="badge badge-pink">${e(locVal(r.category || 'Client'))}</span></td>
          <td style="color:var(--gold-primary);">${'★'.repeat(Number(r.rating) || 5)}</td>
          <td style="max-width:340px;">${e(r.comment)}</td>
          <td>${r.featured ? `<span class="badge badge-success">${e(tr('admin.badgeVisible'))}</span>` : `<span class="badge badge-warning">${e(tr('admin.badgeHidden'))}</span>`}</td>
          <td>
            <div class="action-row">
              <button type="button" class="btn-xs gold js-rev-toggle" data-id="${e(r.id)}">${r.featured ? e(tr('common.hide')) : e(tr('admin.btnFeature'))}</button>
              <button type="button" class="btn-xs reject js-rev-del" data-id="${e(r.id)}">${e(tr('common.delete'))}</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="6">No reviews yet.</td></tr>';
    }

    function openAddReviewModal() {
      openModal('Add Customer Review', `
        <form id="review-add-form" class="form-grid">
          <div class="form-group">
            <label>Reviewer Name *</label>
            <input type="text" id="rf-name" class="form-control" required />
          </div>
          <div class="form-group">
            <label>Role / City *</label>
            <input type="text" id="rf-role" class="form-control" placeholder="e.g. Bridal Client • Bodwad" required />
          </div>
          <div class="form-group">
            <label>Category</label>
            <select id="rf-cat" class="form-control">
              <option value="Service">Bridal / Service Client</option>
              <option value="Academy">Academy Student</option>
            </select>
          </div>
          <div class="form-group">
            <label>Rating</label>
            <select id="rf-rating" class="form-control">
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
            </select>
          </div>
          <div class="form-group full">
            <label>Testimonial Quote *</label>
            <textarea id="rf-comment" class="form-control" rows="3" required></textarea>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.75rem;">
            <button type="button" class="btn btn-outline btn-sm" id="rf-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Publish Review</button>
          </div>
        </form>
      `);

      document.getElementById('rf-cancel').addEventListener('click', closeModal);
      document.getElementById('review-add-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        KMAStorage.addReview({
          name: document.getElementById('rf-name').value.trim(),
          role: document.getElementById('rf-role').value.trim(),
          category: document.getElementById('rf-cat').value,
          rating: Number(document.getElementById('rf-rating').value) || 5,
          comment: document.getElementById('rf-comment').value.trim(),
          featured: true
        });
        KMAUI.showToast('Customer review published!');
        closeModal();
        updateSidebarCounts();
        renderReviewsPanel();
      });
    }

    /* ----------------------------------------------------------------------
       9. Website Settings & Admin Password Change
       ---------------------------------------------------------------------- */
    function renderSettingsPanel() {
      const s = KMAStorage.getSettings();
      const map = {
        'set-academy-name': s.academyName,
        'set-tagline': s.tagline,
        'set-founder': s.founderName,
        'set-phone': s.phone,
        'set-whatsapp': s.whatsappNumber,
        'set-email': s.email,
        'set-address': s.address,
        'set-hours': s.workingHours,
        'set-insta-handle': s.instagramHandle,
        'set-insta-url': s.instagramUrl,
        'set-map-embed': s.googleMapsEmbed,
        'set-announcement': s.announcementText,
        'set-hero-title': s.heroTitle,
        'set-hero-subtitle': s.heroSubtitle
      };
      Object.keys(map).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = map[id] || '';
      });
    }

    function renderActivePanel(panelId) {
      switch (panelId) {
        case 'overview': renderOverview(); break;
        case 'courses': renderCoursesPanel(); break;
        case 'students': renderStudentsPanel(); break;
        case 'bookings': renderBookingsPanel(); break;
        case 'services': renderServicesPanel(); break;
        case 'gallery': renderGalleryPanel(); break;
        case 'enquiries': renderEnquiriesPanel(); break;
        case 'reviews': renderReviewsPanel(); break;
        case 'settings': renderSettingsPanel(); break;
        default: break;
      }
    }

    // Global Event Bindings inside Dashboard
    document.getElementById('btn-add-course')?.addEventListener('click', () => openCourseEditor(null));
    document.getElementById('btn-add-service')?.addEventListener('click', () => openServiceEditor(null));
    document.getElementById('btn-add-gallery')?.addEventListener('click', openGalleryUploader);
    document.getElementById('btn-add-review')?.addEventListener('click', openAddReviewModal);

    document.getElementById('admin-course-search')?.addEventListener('input', renderCoursesPanel);
    document.getElementById('admin-student-search')?.addEventListener('input', renderStudentsPanel);
    document.getElementById('admin-booking-filter')?.addEventListener('change', renderBookingsPanel);
    document.getElementById('admin-gallery-filter')?.addEventListener('change', renderGalleryPanel);

    // Table Action Delegations
    appRoot.addEventListener('click', (ev) => {
      const target = ev.target;

      // Overview quick booking approve/reject
      if (target.closest('.js-ov-approve')) {
        KMAStorage.updateBookingStatus(target.closest('.js-ov-approve').dataset.id, 'Approved');
        KMAUI.showToast('Booking approved!');
        updateSidebarCounts();
        renderOverview();
        return;
      }
      if (target.closest('.js-ov-reject')) {
        KMAStorage.updateBookingStatus(target.closest('.js-ov-reject').dataset.id, 'Rejected');
        KMAUI.showToast('Booking marked as Rejected.');
        updateSidebarCounts();
        renderOverview();
        return;
      }

      // Courses
      if (target.closest('.js-edit-course')) {
        openCourseEditor(target.closest('.js-edit-course').dataset.id);
        return;
      }
      if (target.closest('.js-del-course')) {
        const id = target.closest('.js-del-course').dataset.id;
        if (confirm('Delete this course permanently?')) {
          KMAStorage.deleteCourse(id);
          KMAUI.showToast('Course deleted.');
          updateSidebarCounts();
          renderCoursesPanel();
        }
        return;
      }

      // Students
      if (target.closest('.js-view-student')) {
        openStudentDetailsModal(target.closest('.js-view-student').dataset.id);
        return;
      }
      if (target.closest('.js-confirm-student')) {
        KMAStorage.updateStudentStatus(target.closest('.js-confirm-student').dataset.id, 'Confirmed', 'Enrolled — Eligible on Completion');
        KMAUI.showToast('Student admission confirmed!');
        renderStudentsPanel();
        return;
      }
      if (target.closest('.js-cert-student')) {
        KMAStorage.updateStudentStatus(target.closest('.js-cert-student').dataset.id, 'Confirmed', 'Certificate Issued');
        KMAUI.showToast('Certificate status updated to Issued.');
        renderStudentsPanel();
        return;
      }
      if (target.closest('.js-del-student')) {
        const id = target.closest('.js-del-student').dataset.id;
        if (confirm('Remove this student admission record?')) {
          KMAStorage.deleteStudent(id);
          KMAUI.showToast('Student record removed.');
          updateSidebarCounts();
          renderStudentsPanel();
        }
        return;
      }

      // Bookings
      if (target.closest('.js-bk-status')) {
        const btn = target.closest('.js-bk-status');
        KMAStorage.updateBookingStatus(btn.dataset.id, btn.dataset.status);
        KMAUI.showToast(`Booking ${btn.dataset.id} updated to ${btn.dataset.status}.`);
        updateSidebarCounts();
        renderBookingsPanel();
        return;
      }
      if (target.closest('.js-bk-download')) {
        const id = target.closest('.js-bk-download').dataset.id;
        const bk = KMAStorage.getBookings().find(b => b.id === id);
        if (bk && global.KMABooking) global.KMABooking.downloadBookingSlip(bk);
        return;
      }
      if (target.closest('.js-bk-del')) {
        const id = target.closest('.js-bk-del').dataset.id;
        if (confirm('Delete this booking record?')) {
          KMAStorage.deleteBooking(id);
          KMAUI.showToast('Booking removed.');
          updateSidebarCounts();
          renderBookingsPanel();
        }
        return;
      }

      // Services
      if (target.closest('.js-edit-service')) {
        openServiceEditor(target.closest('.js-edit-service').dataset.id);
        return;
      }
      if (target.closest('.js-del-service')) {
        const id = target.closest('.js-del-service').dataset.id;
        if (confirm('Remove this makeup service?')) {
          KMAStorage.deleteService(id);
          KMAUI.showToast('Service removed.');
          updateSidebarCounts();
          renderServicesPanel();
        }
        return;
      }

      // Gallery
      if (target.closest('.js-del-gallery')) {
        const id = target.closest('.js-del-gallery').dataset.id;
        if (confirm('Remove this image from the gallery?')) {
          KMAStorage.deleteGalleryItem(id);
          KMAUI.showToast('Gallery item removed.');
          updateSidebarCounts();
          renderGalleryPanel();
        }
        return;
      }

      // Enquiries
      if (target.closest('.js-enq-status')) {
        const btn = target.closest('.js-enq-status');
        KMAStorage.updateEnquiryStatus(btn.dataset.id, btn.dataset.status);
        KMAUI.showToast(`Enquiry marked as ${btn.dataset.status}.`);
        renderEnquiriesPanel();
        return;
      }
      if (target.closest('.js-enq-del')) {
        const id = target.closest('.js-enq-del').dataset.id;
        if (confirm('Delete this enquiry?')) {
          KMAStorage.deleteEnquiry(id);
          KMAUI.showToast('Enquiry deleted.');
          updateSidebarCounts();
          renderEnquiriesPanel();
        }
        return;
      }

      // Reviews
      if (target.closest('.js-rev-toggle')) {
        KMAStorage.toggleReviewFeatured(target.closest('.js-rev-toggle').dataset.id);
        KMAUI.showToast('Review visibility updated.');
        renderReviewsPanel();
        return;
      }
      if (target.closest('.js-rev-del')) {
        const id = target.closest('.js-rev-del').dataset.id;
        if (confirm('Delete this review?')) {
          KMAStorage.deleteReview(id);
          KMAUI.showToast('Review deleted.');
          updateSidebarCounts();
          renderReviewsPanel();
        }
      }
    });

    // Website Settings Form
    document.getElementById('admin-settings-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const updated = {
        academyName: document.getElementById('set-academy-name').value.trim(),
        tagline: document.getElementById('set-tagline').value.trim(),
        founderName: document.getElementById('set-founder').value.trim(),
        phone: document.getElementById('set-phone').value.trim(),
        whatsappNumber: document.getElementById('set-whatsapp').value.replace(/[^0-9]/g, ''),
        email: document.getElementById('set-email').value.trim(),
        address: document.getElementById('set-address').value.trim(),
        workingHours: document.getElementById('set-hours').value.trim(),
        instagramHandle: document.getElementById('set-insta-handle').value.trim(),
        instagramUrl: document.getElementById('set-insta-url').value.trim(),
        googleMapsEmbed: document.getElementById('set-map-embed').value.trim(),
        announcementText: document.getElementById('set-announcement').value.trim(),
        heroTitle: document.getElementById('set-hero-title').value.trim(),
        heroSubtitle: document.getElementById('set-hero-subtitle').value.trim()
      };
      const res = KMAStorage.saveSettings(updated);
      if (res.ok) {
        syncAdminBrand();
        KMAUI.showToast('Website settings updated across all pages!');
      } else {
        KMAUI.showToast(res.error, 'error');
      }
    });

    // Change Admin Password Form
    document.getElementById('admin-password-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const cur = document.getElementById('pwd-current').value;
      const next = document.getElementById('pwd-new').value;
      const conf = document.getElementById('pwd-confirm').value;

      if (next !== conf) {
        KMAUI.showToast('New password and confirmation do not match.', 'error');
        return;
      }
      const res = KMAStorage.changeAdminPassword(cur, next);
      if (!res.ok) {
        KMAUI.showToast(res.error, 'error');
        return;
      }
      ev.target.reset();
      KMAUI.showToast('Admin password updated successfully!');
    });

    // Reset Demo Data Button
    document.getElementById('btn-reset-demo')?.addEventListener('click', () => {
      if (confirm('Reset courses, services, gallery, reviews, and sample records back to default demo data?')) {
        KMAStorage.resetDemoData();
        syncAdminBrand();
        updateSidebarCounts();
        renderSettingsPanel();
        KMAUI.showToast('Demo data restored cleanly!');
      }
    });

    // CSV & JSON Exports
    document.getElementById('export-students-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-students-admissions.csv', KMAStorage.getStudents());
      KMAUI.showToast(res.ok ? 'Students CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-bookings-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-appointment-bookings.csv', KMAStorage.getBookings());
      KMAUI.showToast(res.ok ? 'Bookings CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-courses-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-courses.csv', KMAStorage.getCourses());
      KMAUI.showToast(res.ok ? 'Courses CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-services-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-services.csv', KMAStorage.getServices());
      KMAUI.showToast(res.ok ? 'Services CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-enquiries-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-enquiries.csv', KMAStorage.getEnquiries());
      KMAUI.showToast(res.ok ? 'Enquiries CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-reviews-csv')?.addEventListener('click', () => {
      const res = KMAStorage.exportToCSV('kma-reviews.csv', KMAStorage.getReviews());
      KMAUI.showToast(res.ok ? 'Reviews CSV exported!' : res.error, res.ok ? 'success' : 'error');
    });
    document.getElementById('export-all-json')?.addEventListener('click', () => {
      KMAStorage.exportAllBackupJSON();
      KMAUI.showToast('Full LocalStorage JSON backup downloaded!');
    });

    // Quick Export buttons inside Students/Bookings tables too
    document.getElementById('btn-students-export-quick')?.addEventListener('click', () => {
      KMAStorage.exportToCSV('kma-students-admissions.csv', KMAStorage.getStudents());
      KMAUI.showToast('Students CSV exported!');
    });
    document.getElementById('btn-bookings-export-quick')?.addEventListener('click', () => {
      KMAStorage.exportToCSV('kma-appointment-bookings.csv', KMAStorage.getBookings());
      KMAUI.showToast('Bookings CSV exported!');
    });

    syncAdminBrand();
    updateSidebarCounts();
    switchPanel('overview');

    document.addEventListener('kma:langchange', () => {
      syncAdminBrand();
      if (panelTitleEl) {
        const titleKey = panelTitleKeys[currentPanelId];
        panelTitleEl.textContent = titleKey ? tr(titleKey) : tr('admin.dashboardSub');
      }
      renderActivePanel(currentPanelId);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLoginPage();
    initDashboardPage();
  });
})(window);
