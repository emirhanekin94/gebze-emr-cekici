/**
 * ============================================================================
 * XXX ÇEKİCİ (GEBZE) — MAIN INTERACTION, WHATSAPP iOS-SAFE & ADS CONVERSION JS
 * Zero dependencies • Deferred • PageSpeed 100 • Zero Quote Form
 * ============================================================================
 */
(function () {
  'use strict';

  var cfg = window.__SITE_ADS__ || {};
  var WHATSAPP_PHONE = cfg.whatsapp || '905421245448';
  var BRAND_NAME = cfg.brand || 'Çayırova Oto Çekici';
  var PAGE_REGION = cfg.regionName || 'Çayırova';

  // ── 1. Deferred GA4 & Google Ads (gtag.js) Loader ──────────────────────────
  var gtagLoaded = false;
  function loadGtagOnce() {
    if (gtagLoaded) return;
    var primaryId = cfg.ga4Id || cfg.adsId;
    if (!primaryId) return;
    gtagLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (cfg.ga4Id) window.gtag('config', cfg.ga4Id);
    if (cfg.adsId) window.gtag('config', cfg.adsId);

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(primaryId);
    document.head.appendChild(s);
  }

  if (cfg.ga4Id || cfg.adsId) {
    if (/[?&](gclid|wbraid|gbraid|gad_source)=/i.test(window.location.search)) {
      loadGtagOnce();
    } else {
      ['pointerdown', 'click', 'touchstart', 'scroll', 'keydown'].forEach(function (ev) {
        window.addEventListener(ev, loadGtagOnce, { once: true, passive: true });
      });
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(loadGtagOnce, { timeout: 4000 });
      } else {
        window.setTimeout(loadGtagOnce, 4000);
      }
    }
  }

  // ── 2. Google Ads Conversion Helper (Beacon, iOS Safari Safe) ──────────────
  function gtag_report_conversion(sendTo, callback) {
    loadGtagOnce();
    if (sendTo && typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'conversion', {
          send_to: sendTo,
          value: 1.0,
          currency: 'TRY',
          transport_type: 'beacon'
        });
      } catch (e) {}
    }
    if (typeof callback === 'function') callback();
    return true;
  }
  window.gtag_report_conversion = gtag_report_conversion;

  function trackEvent(eventName, params) {
    var payload = Object.assign({
      event: eventName,
      region: PAGE_REGION,
      page_path: window.location.pathname
    }, params || {});

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', eventName, Object.assign({ transport_type: 'beacon', region: PAGE_REGION }, params || {}));
      } catch (e) {}
    }
  }

  function buildWhatsAppUrl(message) {
    return 'https://api.whatsapp.com/send?phone=' + encodeURIComponent(WHATSAPP_PHONE) + '&text=' + encodeURIComponent(message);
  }

  // ── 3. Header Scroll State & Mobile Drawer ─────────────────────────────────
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  var menuBtn = document.querySelector('[data-menu-toggle]');
  var drawer = document.getElementById('mobile-drawer');
  var scrim = document.getElementById('drawer-scrim');
  var closeBtn = document.querySelector('[data-drawer-close]');
  if (menuBtn && drawer) {
    var setMenu = function (open) {
      drawer.classList.toggle('is-open', open);
      if (scrim) scrim.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!drawer.classList.contains('is-open'));
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false);
    });
  }

  // ── 4. Home Regions "Show All / Show Less" Toggle ──────────────────────────
  var toggleRegionsBtn = document.getElementById('toggle-regions-btn');
  if (toggleRegionsBtn) {
    toggleRegionsBtn.addEventListener('click', function () {
      var extras = document.querySelectorAll('[data-extra-region="true"]');
      var isExpanded = toggleRegionsBtn.getAttribute('data-expanded') === 'true';
      extras.forEach(function (card) {
        card.classList.toggle('is-hidden', isExpanded);
      });
      var nextState = !isExpanded;
      toggleRegionsBtn.setAttribute('data-expanded', nextState ? 'true' : 'false');
      toggleRegionsBtn.textContent = nextState
        ? 'Daha Az Bölge Göster'
        : toggleRegionsBtn.getAttribute('data-label-more');
    });
  }

  // ── 5. FAQ Accordion ───────────────────────────────────────────────────────
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var willOpen = !item.classList.contains('is-open');
      var list = item.parentElement;
      if (list) {
        list.querySelectorAll('.faq-item.is-open').forEach(function (other) {
          other.classList.remove('is-open');
          var ob = other.querySelector('.faq-q');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
      }
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  // ── 6. Gallery Lightbox ────────────────────────────────────────────────────
  var lightbox = document.getElementById('gallery-lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var lbClose = document.getElementById('lb-close');

  if (lightbox && lbImg && lbCap) {
    var closeLb = function () {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        lbImg.src = trigger.getAttribute('data-lightbox-src') || '';
        lbImg.alt = trigger.getAttribute('data-lightbox-cap') || BRAND_NAME;
        lbCap.textContent = trigger.getAttribute('data-lightbox-cap') || '';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLb();
    });
  }

  // ── 7. Click-to-Load Google Maps Facade ────────────────────────────────────
  document.querySelectorAll('[data-map-embed]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.map-facade');
      var src = btn.getAttribute('data-map-embed');
      if (!wrap || !src) return;
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.loading = 'lazy';
      iframe.title = BRAND_NAME + ' Gebze Konum Haritası';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      wrap.innerHTML = '';
      wrap.appendChild(iframe);
    });
  });

  // ── 8. Global Call (tel:) & WhatsApp Click Tracking ────────────────────────
  document.addEventListener('click', function (e) {
    var telLink = e.target.closest('a[href^="tel:"]');
    if (telLink) {
      var placement = telLink.getAttribute('data-call-placement') || 'page_call';
      trackEvent('click_call', { placement: placement });
      gtag_report_conversion(cfg.adsCallConversion);
      return;
    }

    var waBtn = e.target.closest('.btn-send-location');
    if (waBtn) {
      e.preventDefault();
      var rName = waBtn.getAttribute('data-region') || PAGE_REGION;
      var msg = 'Merhaba ' + BRAND_NAME + ', acil çekiciye ihtiyacım var. Bulunduğum Bölge: ' + rName + ' (Konumumu hemen ardından paylaşıyorum.)';
      var url = buildWhatsAppUrl(msg);
      trackEvent('click_whatsapp', { region: rName });
      trackEvent('konum_at_tiklama', { region: rName });
      gtag_report_conversion(cfg.adsWhatsappConversion);
      window.setTimeout(function () {
        window.open(url, '_blank', 'noopener,noreferrer');
      }, 120);
    }
  });
})();
