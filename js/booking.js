/**
 * Komal's Makeover Academy - Services & Appointment Booking Module
 * Renders makeup services, validates & submits online appointment bookings,
 * tracks booking status, handles cancellation requests, and downloads booking info.
 */

(function (global) {
  'use strict';

  const KMABooking = {};

  function tr(key, vars) {
    return global.KMAI18n ? global.KMAI18n.t(key, vars) : key;
  }

  function locVal(val) {
    return global.KMAI18n ? global.KMAI18n.translateValue(val) : val;
  }

  function locService(service) {
    return global.KMAI18n ? global.KMAI18n.localizeService(service) : service;
  }

  function getLocalizedServiceName(serviceId, fallbackName) {
    if (serviceId) {
      const srv = KMAStorage.getServiceById(serviceId);
      if (srv) return locService(srv).name;
    }
    return fallbackName || 'Makeup Service';
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case 'Approved':
      case 'Confirmed':
      case 'Completed':
        return 'badge-success';
      case 'Pending':
      case 'Cancellation Requested':
        return 'badge-warning';
      case 'Rejected':
      case 'Cancelled':
        return 'badge-danger';
      default:
        return 'badge-info';
    }
  }

  function createServiceCard(rawService) {
    const e = KMAUI.escapeHTML;
    const service = locService(rawService);
    const imgSrc = KMAStorage.resolveAssetPath(service.image);
    const inclusions = Array.isArray(service.inclusions) ? service.inclusions.slice(0, 3) : [];
    const waMsg = global.KMAI18n && global.KMAI18n.getLanguage() === 'mr'
      ? `नमस्कार! मला "${service.name}" (${service.duration}) या सेवेबद्दल माहिती हवी आहे.`
      : `Hello! I would like to enquire about "${service.name}" (${service.duration}).`;
    const waUrl = KMAUI.buildWhatsAppUrl(waMsg);

    return `
      <article class="luxury-card" data-service-id="${e(service.id)}">
        <div class="card-media">
          <img src="${e(imgSrc)}" alt="${e(service.name)}" loading="lazy" />
          <div class="card-media-badges">
            <span class="card-pill">${e(service.category || locVal('Luxury Service'))}</span>
            <span class="card-pill card-pill--gold">${e(service.duration || '2 Hours')}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${e(service.name)}</h3>
          <p class="card-desc">${e(service.description)}</p>

          ${
            inclusions.length
              ? `<ul class="feature-list" style="margin:0 0 1rem;gap:0.4rem;">
                  ${inclusions
                    .map(item => `<li style="font-size:0.83rem;"><span class="check-dot" style="width:18px;height:18px;font-size:0.65rem;">✓</span><span>${e(item)}</span></li>`)
                    .join('')}
                 </ul>`
              : ''
          }

          <div class="card-meta-row">
            <div>
              <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">${e(tr('services.categoryLabel'))}</div>
              <div style="font-size:0.95rem;font-weight:700;color:var(--pink-primary);">${e(service.category || locVal('Luxury Service'))}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">${e(tr('services.sessionTimeLabel'))}</div>
              <div style="font-size:0.84rem;font-weight:600;">${e(service.duration)}</div>
            </div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm js-select-service" data-service-id="${e(service.id)}">${e(tr('services.bookAppointmentBtn'))}</button>
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${e(tr('services.whatsappBtn'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeaturedServices() {
    const grid = document.getElementById('featured-services-grid');
    if (!grid) return;
    const services = KMAStorage.getServices();
    const featured = services.filter(s => s.featured);
    const list = (featured.length ? featured : services).slice(0, 4);
    grid.innerHTML = list.map(createServiceCard).join('');
    bindServiceSelection(grid);
  }

  function renderAllServices() {
    const grid = document.getElementById('services-catalog-grid');
    if (!grid) return;
    const filterEl = document.getElementById('service-filter-pills');
    let activeCat = 'All';

    function drawPills() {
      if (!filterEl) return;
      const services = KMAStorage.getServices();
      const cats = ['All', ...Array.from(new Set(services.map(s => s.category).filter(Boolean)))];
      filterEl.innerHTML = cats
        .map(cat => `<button type="button" class="filter-pill ${cat === activeCat ? 'active' : ''}" data-cat="${KMAUI.escapeHTML(cat)}">${KMAUI.escapeHTML(locVal(cat))}</button>`)
        .join('');
    }

    function drawCards() {
      const currentServices = KMAStorage.getServices();
      const filtered = activeCat === 'All' ? currentServices : currentServices.filter(s => s.category === activeCat);
      grid.innerHTML = filtered.map(createServiceCard).join('');
      bindServiceSelection(grid);
    }

    if (filterEl && !filterEl.dataset.boundServicePills) {
      filterEl.dataset.boundServicePills = '1';
      filterEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat');
        drawPills();
        drawCards();
      });
    }

    document.addEventListener('kma:langchange', () => {
      drawPills();
      drawCards();
    });

    drawPills();
    drawCards();
  }

  function bindServiceSelection(container) {
    if (!container || container.dataset.boundServiceSelect) return;
    container.dataset.boundServiceSelect = '1';
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.js-select-service');
      if (!btn) return;
      const serviceId = btn.getAttribute('data-service-id');
      const selectEl = document.getElementById('bk-service');
      if (selectEl) {
        selectEl.value = serviceId;
        selectEl.dispatchEvent(new Event('change'));
        const formSection = document.getElementById('book-appointment');
        if (formSection) formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.location.href = `services.html?service=${encodeURIComponent(serviceId)}#book-appointment`;
      }
    });
  }

  function downloadBookingSlip(booking) {
    const settings = KMAUI.getLocalizedSettings ? KMAUI.getLocalizedSettings() : KMAStorage.getSettings();
    const serviceDisplay = getLocalizedServiceName(booking.serviceId, booking.serviceName);
    const lines = [
      '======================================================',
      `          ${settings.academyName.toUpperCase()}`,
      `          ${settings.tagline}`,
      '======================================================',
      tr('services.receiptRef').toUpperCase(),
      `${tr('services.receiptRef')} : ${booking.id}`,
      `Status           : ${locVal(booking.status)}`,
      `${tr('services.receiptClient')}    : ${booking.customerName}`,
      `${tr('services.receiptMobile')}    : ${booking.mobile}`,
      `${tr('services.receiptEmail')}     : ${booking.email || tr('common.notProvided')}`,
      `${tr('services.receiptService')} : ${serviceDisplay}`,
      `${tr('services.receiptDate')}      : ${booking.date}`,
      `${tr('services.receiptTime')}      : ${locVal(booking.time)}`,
      `${tr('services.receiptVenue')}     : ${locVal(booking.venueType || 'At Studio')}`,
      `Notes            : ${booking.notes || tr('common.none')}`,
      booking.cancellationReason ? `${tr('services.receiptCancelNote')} ${booking.cancellationReason}` : null,
      `${tr('services.receiptBookedOn')} : ${KMAUI.formatDate(booking.createdAt)}`,
      '------------------------------------------------------',
      `${settings.address}`,
      `${settings.phone}`,
      '======================================================'
    ].filter(Boolean);

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Booking-${booking.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    KMAUI.showToast(tr('services.toastDownloaded', { id: booking.id }));
  }

  function renderBookingReceiptHTML(booking) {
    const e = KMAUI.escapeHTML;
    const badgeClass = getStatusBadgeClass(booking.status);
    const canCancel = booking.status === 'Pending' || booking.status === 'Approved';
    const serviceDisplay = getLocalizedServiceName(booking.serviceId, booking.serviceName);
    const waMsg = global.KMAI18n && global.KMAI18n.getLanguage() === 'mr'
      ? `नमस्कार! माझ्या अपॉइंटमेंट बुकिंग आयडी ${booking.id} (${serviceDisplay} - ${booking.date}, ${locVal(booking.time)}) बद्दल अपडेट हवा आहे.`
      : `Hello! Following up on my appointment booking ID ${booking.id} (${booking.serviceName} on ${booking.date} at ${booking.time}).`;

    return `
      <div class="receipt-card" data-booking-id="${e(booking.id)}">
        <div class="receipt-header">
          <div>
            <span style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--text-muted);">${e(tr('services.receiptRef'))}</span>
            <h3 class="font-display" style="font-size:1.75rem;">${e(booking.id)}</h3>
          </div>
          <span class="badge ${badgeClass}">${e(locVal(booking.status))}</span>
        </div>

        <div class="receipt-grid">
          <div class="receipt-item"><span>${e(tr('services.receiptClient'))}</span><strong>${e(booking.customerName)}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptMobile'))}</span><strong>${e(booking.mobile)}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptService'))}</span><strong>${e(serviceDisplay)}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptEmail'))}</span><strong>${e(booking.email || tr('common.notProvided'))}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptDate'))}</span><strong>${e(booking.date)}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptTime'))}</span><strong>${e(locVal(booking.time))}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptVenue'))}</span><strong>${e(locVal(booking.venueType || 'At Studio'))}</strong></div>
          <div class="receipt-item"><span>${e(tr('services.receiptBookedOn'))}</span><strong>${KMAUI.formatDate(booking.createdAt)}</strong></div>
        </div>

        ${
          booking.cancellationReason
            ? `<div style="margin-top:1rem;padding:0.75rem 1rem;border-radius:10px;background:var(--warning-bg);font-size:0.86rem;">
                <strong>${e(tr('services.receiptCancelNote'))}</strong> ${e(booking.cancellationReason)}
               </div>`
            : ''
        }

        <div class="no-print" style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.35rem;">
          <button type="button" class="btn btn-gold btn-sm js-download-booking" data-id="${e(booking.id)}">${e(tr('services.downloadInfoBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm js-print-booking">${e(tr('services.printSlipBtn'))}</button>
          ${
            canCancel
              ? `<button type="button" class="btn btn-soft btn-sm js-request-cancel" data-id="${e(booking.id)}">${e(tr('services.requestCancelBtn'))}</button>`
              : ''
          }
          <a href="${KMAUI.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${e(tr('services.whatsappStudioBtn'))}</a>
        </div>
      </div>
    `;
  }

  function handleReceiptCardActions(container, onUpdated) {
    if (!container || container.dataset.boundReceiptActions) return;
    container.dataset.boundReceiptActions = '1';

    container.addEventListener('click', (e) => {
      const dlBtn = e.target.closest('.js-download-booking');
      if (dlBtn) {
        const id = dlBtn.getAttribute('data-id');
        const booking = KMAStorage.getBookings().find(b => b.id === id);
        if (booking) downloadBookingSlip(booking);
        return;
      }

      if (e.target.closest('.js-print-booking')) {
        window.print();
        return;
      }

      const cancelBtn = e.target.closest('.js-request-cancel');
      if (cancelBtn) {
        const id = cancelBtn.getAttribute('data-id');
        const card = cancelBtn.closest('.receipt-card');
        if (card.querySelector('.cancel-reason-box')) return;

        const box = document.createElement('div');
        box.className = 'cancel-reason-box no-print';
        box.style.cssText = 'margin-top:1rem;padding:1rem;border-radius:12px;background:var(--bg-secondary);border:1px solid var(--border-subtle);';
        box.innerHTML = `
          <label style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:0.45rem;">${KMAUI.escapeHTML(tr('services.cancelReasonLabel'))}</label>
          <input type="text" class="form-control js-cancel-reason-input" placeholder="${KMAUI.escapeHTML(tr('services.cancelReasonPlaceholder'))}" />
          <div style="display:flex;gap:0.55rem;margin-top:0.7rem;">
            <button type="button" class="btn btn-primary btn-sm js-confirm-cancel-req" data-id="${KMAUI.escapeHTML(id)}">${KMAUI.escapeHTML(tr('services.submitCancelBtn'))}</button>
            <button type="button" class="btn btn-outline btn-sm js-dismiss-cancel-req">${KMAUI.escapeHTML(tr('services.keepBookingBtn'))}</button>
          </div>
        `;
        card.appendChild(box);
        return;
      }

      if (e.target.closest('.js-dismiss-cancel-req')) {
        const box = e.target.closest('.cancel-reason-box');
        if (box) box.remove();
        return;
      }

      const confirmCancel = e.target.closest('.js-confirm-cancel-req');
      if (confirmCancel) {
        const id = confirmCancel.getAttribute('data-id');
        const box = confirmCancel.closest('.cancel-reason-box');
        const reasonInput = box ? box.querySelector('.js-cancel-reason-input') : null;
        const reason = reasonInput ? reasonInput.value.trim() : '';
        if (!reason) {
          KMAUI.showToast(tr('services.errCancelReason'), 'error');
          if (reasonInput) reasonInput.focus();
          return;
        }
        const res = KMAStorage.updateBookingStatus(id, 'Cancellation Requested', reason);
        if (res.ok) {
          KMAUI.showToast(tr('services.toastCancelSent', { id }));
          if (typeof onUpdated === 'function') onUpdated(id);
        }
      }
    });
  }

  function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    const serviceSelect = document.getElementById('bk-service');
    const dateInput = document.getElementById('bk-date');
    const pricePreview = document.getElementById('bk-price-preview');
    const resultEl = document.getElementById('booking-confirmation-area');
    let lastConfirmedBookingId = null;

    function populateServices(preserveSelection) {
      const prevValue = preserveSelection ? serviceSelect.value : '';
      const services = KMAStorage.getServices();
      serviceSelect.innerHTML =
        `<option value="">${KMAUI.escapeHTML(tr('services.chooseServiceOption'))}</option>` +
        services
          .map(s => {
            const loc = locService(s);
            return `<option value="${KMAUI.escapeHTML(s.id)}">${KMAUI.escapeHTML(loc.name)} — ${KMAUI.escapeHTML(loc.duration)}</option>`;
          })
          .join('');

      if (prevValue && services.some(s => s.id === prevValue)) {
        serviceSelect.value = prevValue;
      } else if (!preserveSelection) {
        const params = new URLSearchParams(window.location.search);
        const preselect = params.get('service');
        if (preselect && services.some(s => s.id === preselect)) {
          serviceSelect.value = preselect;
        }
      }
      updatePricePreview();
    }

    function updatePricePreview() {
      const rawSrv = KMAStorage.getServiceById(serviceSelect.value);
      const srv = rawSrv ? locService(rawSrv) : null;
      if (pricePreview) {
        pricePreview.innerHTML = srv
          ? tr('services.previewSelected', {
              name: KMAUI.escapeHTML(srv.name),
              category: KMAUI.escapeHTML(srv.category || locVal('Luxury Service')),
              duration: KMAUI.escapeHTML(srv.duration)
            })
          : KMAUI.escapeHTML(tr('services.previewDefault'));
      }
    }

    function renderConfirmedReceipt() {
      if (!resultEl || !lastConfirmedBookingId) return;
      const latest = KMAStorage.getBookings().find(b => b.id === lastConfirmedBookingId);
      if (!latest) return;
      resultEl.innerHTML = `
        <div style="margin-bottom:0.75rem;color:var(--success);font-weight:700;">
          ${KMAUI.escapeHTML(tr('services.bookingSuccessNote'))}
        </div>
        ${renderBookingReceiptHTML(latest)}
      `;
    }

    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
    }

    serviceSelect.addEventListener('change', updatePricePreview);
    populateServices(false);

    document.addEventListener('kma:langchange', () => {
      populateServices(true);
      renderConfirmedReceipt();
    });

    function setErr(id, msg) {
      const input = document.getElementById(id);
      const errEl = document.getElementById(id + '-err');
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (errEl) errEl.textContent = msg || '';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const serviceId = serviceSelect.value;
      const date = document.getElementById('bk-date').value;
      const time = document.getElementById('bk-time').value;
      const customerName = document.getElementById('bk-name').value.trim();
      const mobile = document.getElementById('bk-mobile').value.replace(/\s+/g, '');
      const email = document.getElementById('bk-email').value.trim();
      const venueType = document.getElementById('bk-venue').value;
      const notes = document.getElementById('bk-notes').value.trim();

      setErr('bk-service', '');
      setErr('bk-date', '');
      setErr('bk-time', '');
      setErr('bk-name', '');
      setErr('bk-mobile', '');

      if (!serviceId) {
        setErr('bk-service', tr('services.errService'));
        valid = false;
      }
      if (!date) {
        setErr('bk-date', tr('services.errDate'));
        valid = false;
      }
      if (!time) {
        setErr('bk-time', tr('services.errTime'));
        valid = false;
      }
      if (customerName.length < 2) {
        setErr('bk-name', tr('services.errName'));
        valid = false;
      }
      if (!/^[+\d][\d\s-]{8,14}$/.test(mobile)) {
        setErr('bk-mobile', tr('services.errMobile'));
        valid = false;
      }

      if (!valid) {
        KMAUI.showToast(tr('services.errFormToast'), 'error');
        return;
      }

      const srv = KMAStorage.getServiceById(serviceId);
      const res = KMAStorage.addBooking({
        customerName,
        mobile,
        email,
        serviceId,
        serviceName: srv ? srv.name : 'Makeup Service',
        date,
        time,
        venueType,
        notes
      });

      if (!res.ok) {
        KMAUI.showToast(res.error || 'Could not save booking.', 'error');
        return;
      }

      KMAUI.showToast(tr('services.toastBooked', { id: res.record.id }));
      form.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
      updatePricePreview();

      if (resultEl) {
        lastConfirmedBookingId = res.record.id;
        renderConfirmedReceipt();
        handleReceiptCardActions(resultEl, () => {
          renderConfirmedReceipt();
        });
        resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function initTrackBooking() {
    const trackForm = document.getElementById('track-booking-form');
    const resultsArea = document.getElementById('track-booking-results');
    if (!trackForm || !resultsArea) return;
    let lastLookupQuery = null;

    function performLookup(query) {
      lastLookupQuery = query;
      const q = String(query || '').trim().toLowerCase();
      if (!q) {
        resultsArea.innerHTML = `<p style="color:var(--text-muted);">${KMAUI.escapeHTML(tr('services.trackEmpty'))}</p>`;
        return;
      }
      const matches = KMAStorage.getBookings().filter(
        b => b.id.toLowerCase() === q || String(b.mobile).replace(/\D/g, '').includes(q.replace(/\D/g, '') || q)
      );

      if (!matches.length) {
        resultsArea.innerHTML = `
          <div style="padding:1.25rem;border-radius:12px;background:var(--bg-secondary);border:1px solid var(--border-subtle);text-align:center;">
            ${tr('services.trackNotFound', { query: KMAUI.escapeHTML(query) })}
          </div>
        `;
        return;
      }

      resultsArea.innerHTML = `<div style="display:grid;gap:1.25rem;">${matches.map(renderBookingReceiptHTML).join('')}</div>`;
      handleReceiptCardActions(resultsArea, () => performLookup(query));
    }

    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('track-query');
      performLookup(input ? input.value : '');
    });

    document.addEventListener('kma:langchange', () => {
      if (lastLookupQuery !== null) {
        performLookup(lastLookupQuery);
      }
    });
  }

  document.addEventListener('kma:langchange', () => {
    renderFeaturedServices();
  });

  KMABooking.downloadBookingSlip = downloadBookingSlip;
  KMABooking.getStatusBadgeClass = getStatusBadgeClass;
  KMABooking.renderFeaturedServices = renderFeaturedServices;

  document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedServices();
    renderAllServices();
    initBookingForm();
    initTrackBooking();
  });

  global.KMABooking = KMABooking;
})(window);
