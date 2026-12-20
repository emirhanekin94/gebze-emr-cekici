'use strict';
/**
 * ============================================================================
 * TEK KAYNAK PARTIALS — XXX ÇEKİCİ (2026 AWWWARDS EDITORIAL SYSTEM v5)
 * Tüm 57+ sayfada ortak: head(), headerNav(), footer(), stickyActions(), scripts()
 * Ajans Linki: https://getpindijital.com/
 * ============================================================================
 */

const { SITE_URL, BUSINESS, IMAGE_META } = require('../data/business');

const ICONS = {
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  chevronDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  truck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pictureTag(baseName, alt, options) {
  const opts = options || {};
  const meta = IMAGE_META[baseName] || { w: 800, h: 600 };
  const eager = !!opts.eager;
  const loadAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return `<picture>
    <source media="(max-width: 768px)" srcset="/images/${baseName}-m.webp" type="image/webp">
    <img src="/images/${baseName}.webp" alt="${esc(alt)}" width="${meta.w}" height="${meta.h}" ${loadAttr} decoding="async">
  </picture>`;
}

function renderBreadcrumb(items) {
  const html = items.map((it, idx) => {
    if (idx === items.length - 1) return `<span class="bc-current" aria-current="page">${esc(it.label)}</span>`;
    return `<a href="${it.href}">${esc(it.label)}</a><span class="bc-sep" aria-hidden="true">/</span>`;
  }).join('');
  return `<nav class="breadcrumb" aria-label="Sayfa Konumu">${html}</nav>`;
}

function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.label,
      ...(it.href ? { item: SITE_URL + it.href } : {})
    }))
  };
}

function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

function renderHead({ title, description, canonicalPath, preloadHero, jsonLd, noindex = false, placeName = 'Çayırova, Kocaeli' }) {
  const canonical = canonicalPath ? SITE_URL + canonicalPath : '';
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const gscMeta = BUSINESS.analytics.searchConsoleVerification
    ? `\n  <meta name="google-site-verification" content="${esc(BUSINESS.analytics.searchConsoleVerification)}">`
    : '';
  const preloadTags = preloadHero
    ? `\n  <link rel="preload" as="image" href="/images/${preloadHero}-m.webp" media="(max-width: 768px)" fetchpriority="high">
  <link rel="preload" as="image" href="/images/${preloadHero}.webp" media="(min-width: 769px)" fetchpriority="high">`
    : '';
  const gtmIds = [BUSINESS.analytics.gtmId, BUSINESS.analytics.adsGtmId].filter(Boolean);
  const gtmBlock = gtmIds.length
    ? `\n  ${gtmIds.map(id => `<script async src="https://www.googletagmanager.com/gtm.js?id=${esc(id)}"></script>`).join('\n  ')}
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>`
    : '';
  const imgKey = preloadHero || BUSINESS.heroImage.base;
  const imgMeta = IMAGE_META[imgKey] || { w: 800, h: 600 };
  const ogImg = `${SITE_URL}/images/${imgKey}.webp`;

  const ldScripts = (jsonLd || [])
    .map(obj => `<script type="application/ld+json">\n${JSON.stringify(obj)}\n  </script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="tr" id="top">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://getpin-ads-guard.getpindijital.workers.dev" crossorigin>
  <link rel="preload" href="https://getpin-ads-guard.getpindijital.workers.dev/guard.js?site=${BUSINESS.adsGuardSiteId}" as="script">
  <script data-gp-prelock="1">(function(){try{var q=location.search||'';if(!q)return;if(/adsbot|googlebot|google-adwords|lighthouse|pagespeed|google-safety|googleother|googleproducer|google-inspectiontool|bingbot|applebot/i.test(navigator.userAgent||''))return;var pv=/(?:[?&])gp_red_preview=1(?:&|$)/.test(q),pd=/(?:[?&])(?:gclid|wbraid|gbraid|gad_source)=|(?:[?&])utm_medium=cpc(?:&|$)/i.test(q),lk=pv;if(!lk&&pd){var st=JSON.parse(localStorage.getItem('gp_guard_st90_${BUSINESS.adsGuardSiteId}')||'null');if(st){var n=Date.now(),s90=(st.stamps||[]).filter(function(t){return n-t<7776e6}),s30=s90.filter(function(t){return n-t<=2592e6}),pS='';try{pS=sessionStorage.getItem('gp_guard_last_gclid_${BUSINESS.adsGuardSiteId}')||''}catch(e){}var m=q.match(/[?&](?:gclid|wbraid|gbraid)=([^&]+)/),cS=m?decodeURIComponent(m[1]):(location.pathname+':'+q),rld=Boolean(pS&&pS===cS),ht=Boolean(st.telAt&&n-st.telAt<=864e5&&(s90.length+(rld?0:1))<3);if(!ht&&(st.redLocked||(!rld&&(s30.length>=2||(s30.length>=1&&st.lastFastBounce)))))lk=true}}if(lk){var s=document.createElement('style');s.id='gp-prelock';s.textContent='html,body{background:#09090b!important;overflow:hidden!important}body>*{visibility:hidden!important}';document.head.appendChild(s);setTimeout(function(){var x=document.getElementById('gp-prelock');if(x&&!document.getElementById('gp-forensic-root'))x.remove()},2500)}}catch(e){}})();</script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  <meta name="theme-color" content="#F7F7F5">
  <meta name="geo.region" content="TR-41">
  <meta name="geo.placename" content="${esc(placeName)}">
  <meta name="geo.position" content="${BUSINESS.geo.lat};${BUSINESS.geo.lng}">
  <meta name="ICBM" content="${BUSINESS.geo.lat}, ${BUSINESS.geo.lng}">${gscMeta}
  ${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:site_name" content="${esc(BUSINESS.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  ${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ''}
  <meta property="og:image" content="${esc(ogImg)}">
  <meta property="og:image:width" content="${imgMeta.w}">
  <meta property="og:image:height" content="${imgMeta.h}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImg)}">
  <link rel="icon" type="image/svg+xml" href="/images/favicon.svg">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@700;800&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@700;800&display=swap"></noscript>${preloadTags}
  <link rel="stylesheet" href="/css/style.css?v=8">${gtmBlock}
  ${ldScripts}
</head>`;
}

function renderHeaderNav(regionCtx) {
  const navTitle = regionCtx ? `${regionCtx.name.toUpperCase()} ÇEKİCİ` : BUSINESS.name.toUpperCase();
  const navSub = regionCtx ? `7/24 ${regionCtx.name} Nöbetçi Filosu` : BUSINESS.navSub;

  const navLinks = [
    { n: '01', href: '/', label: 'Ana Sayfa' },
    { n: '02', href: '/hizmetler/', label: 'Hizmetler' },
    { n: '03', href: '/bolgeler/', label: 'Bölgeler' },
    { n: '04', href: '/galeri.html', label: 'Galeri' },
    { n: '05', href: '/blog/', label: 'Rehber' },
    { n: '06', href: '/hakkimizda.html', label: 'Hakkımızda' },
    { n: '07', href: '/iletisim.html', label: 'İletişim' }
  ];

  const desktopHtml = navLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join('\n        ');
  const mobileHtml = navLinks
    .map(l => `<a href="${l.href}"><span class="drawer-link-left"><span class="drawer-num">${l.n}</span><span>${l.label}</span></span>${ICONS.arrowRight}</a>`)
    .join('\n      ');

  return `
  <a class="skip-link" href="#main-content">Ana içeriğe geç</a>
  <header class="site-header">
    <div class="container header-row">
      <a href="/" class="brand-link" aria-label="${esc(navTitle)} Ana Sayfa">
        <img src="/images/logo.svg" alt="${esc(BUSINESS.name)} Logo" class="brand-logo" width="36" height="36">
        <div class="brand-text">
          <span class="brand-title">${esc(navTitle)}</span>
          <span class="brand-sub">${esc(navSub)}</span>
        </div>
      </a>

      <nav class="desktop-nav" aria-label="Ana Menü">
        ${desktopHtml}
      </nav>

      <div class="header-right">
        <a href="tel:${BUSINESS.phoneTel}" class="btn-header-call" data-call-placement="header_call">
          ${ICONS.phone}
          <span>${esc(BUSINESS.phoneDisplay)}</span>
        </a>
        <button type="button" class="menu-toggle" data-menu-toggle aria-label="Menüyü Aç" aria-expanded="false" aria-controls="mobile-drawer">
          ${ICONS.menu}
        </button>
      </div>
    </div>
  </header>

  <div id="drawer-scrim" class="drawer-scrim" aria-hidden="true"></div>
  <nav id="mobile-drawer" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobil Menü">
    <div class="drawer-head">
      <div class="drawer-head-left">
        <img src="/images/logo.svg" alt="${esc(BUSINESS.name)}" width="30" height="30">
        <span class="drawer-kicker">NAVİGASYON</span>
      </div>
      <button type="button" class="drawer-close" data-drawer-close aria-label="Menüyü Kapat">
        ${ICONS.close}
      </button>
    </div>

    <div class="mobile-drawer-list">
      ${mobileHtml}
    </div>

    <div class="drawer-foot">
      <span class="drawer-status"><span class="live-dot"></span> 7/24 Aktif Nöbetçi Filo</span>
      <span class="drawer-meta">Çayırova &amp; Gebze, Kocaeli &middot; Oto Çekici &amp; Yol Yardım</span>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container footer-bento">
      <div class="footer-cta-strip">
        <div class="f-strip-left">
          <a href="/" class="f-strip-brand">
            <img src="/images/logo.svg" alt="${esc(BUSINESS.name)} Logo" width="32" height="32" loading="lazy">
            <span>${esc(BUSINESS.name.toUpperCase())}</span>
          </a>
          <p class="f-strip-sub">Çayırova, Gebze, Şekerpınar, GOSB, TEM Otoyolu, E-5 ve Darıca genelinde 7/24 kesintisiz oto çekici ve yol yardım.</p>
        </div>
        <div class="f-strip-actions">
          <a href="tel:${BUSINESS.phoneTel}" class="f-btn-white" data-call-placement="footer_nap">
            ${ICONS.phone}
            <span>${esc(BUSINESS.phoneDisplay)}</span>
          </a>
          <a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="f-btn-glass btn-send-location" data-region="Çayırova" rel="noopener noreferrer">
            ${ICONS.whatsapp}
            <span>WhatsApp Konum</span>
          </a>
        </div>
      </div>

      <div class="footer-card">
        <div class="footer-columns">
          <div class="f-col">
            <h3>Hizmetler</h3>
            <ul>
              <li><a href="/hizmetler/kayar-kasa-oto-cekici.html">Kayar Kasa Çekici</a></li>
              <li><a href="/hizmetler/oto-kurtarma.html">Kazalı Oto Kurtarma</a></li>
              <li><a href="/hizmetler/aparatli-ahtapot-cekici.html">Aparatlı &amp; Ahtapot</a></li>
              <li><a href="/hizmetler/kapali-otopark-cekici.html">Kapalı Otopark Çekici</a></li>
              <li><a href="/hizmetler/aku-takviye.html">7/24 Akü Takviye</a></li>
              <li><a href="/hizmetler/ticari-osb-cekici.html">Ticari &amp; OSB Çekici</a></li>
            </ul>
          </div>

          <div class="f-col">
            <h3>Popüler Bölgeler</h3>
            <ul>
              <li><a href="/bolgeler/cayirova-oto-cekici.html">Çayırova Çekici</a></li>
              <li><a href="/bolgeler/gebze-oto-cekici.html">Gebze Çekici</a></li>
              <li><a href="/bolgeler/sekerpinar-oto-cekici.html">Şekerpınar Çekici</a></li>
              <li><a href="/bolgeler/gosb-oto-cekici.html">GOSB Çekici</a></li>
              <li><a href="/bolgeler/tem-otoyolu-oto-cekici.html">TEM Otoyolu Çekici</a></li>
              <li><a href="/bolgeler/darica-oto-cekici.html">Darıca Çekici</a></li>
            </ul>
          </div>

          <div class="f-col">
            <h3>Kurumsal</h3>
            <ul>
              <li><a href="/hakkimizda.html">Hakkımızda &amp; Filo</a></li>
              <li><a href="/bolgeler/">Tüm Bölgeler (46)</a></li>
              <li><a href="/galeri.html">Saha Operasyonları</a></li>
              <li><a href="/blog/">Sürücü Rehberi</a></li>
              <li><a href="/iletisim.html">İletişim &amp; Konum</a></li>
              <li><a href="/gizlilik-politikasi.html">Gizlilik &amp; KVKK</a></li>
            </ul>
          </div>

          <div class="f-col f-col-nap">
            <h3>Merkez &amp; İletişim</h3>
            <div class="f-nap-meta">
              <strong>${esc(BUSINESS.legalName)}</strong>
              <span>${esc(BUSINESS.address.street)}, ${esc(BUSINESS.address.postalCode)} ${esc(BUSINESS.address.locality)}/${esc(BUSINESS.address.region)}</span>
              ${BUSINESS.email ? `<a href="mailto:${BUSINESS.email}">${esc(BUSINESS.email)}</a>` : ''}
              <span>${esc(BUSINESS.hours)}</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-bottom-row">
            <div class="footer-legal">
              <span>&copy; 2026 ${esc(BUSINESS.name)}. Tüm hakları saklıdır.</span>
              <span aria-hidden="true">&middot;</span>
              <a href="/gizlilik-politikasi.html">Gizlilik &amp; KVKK Politikası</a>
            </div>
            <a href="https://getpindijital.com/" target="_blank" rel="noopener noreferrer" class="getpin-badge">
              Crafted with precision by getpin
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>`;
}

function renderStickyActions(regionName) {
  const targetRegion = regionName || 'Çayırova';
  return `
  <div class="sticky-actions mobile-sticky-dock" role="region" aria-label="Acil İletişim Barı">
    <a href="tel:${BUSINESS.phoneTel}" class="sticky-btn sticky-call" data-call-placement="sticky_bar_call">
      ${ICONS.phone}
      <span>HEMEN ARA</span>
    </a>
    <a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="sticky-btn sticky-wa btn-send-location" data-region="${esc(targetRegion)}" rel="noopener noreferrer">
      ${ICONS.whatsapp}
      <span>KONUM AT</span>
    </a>
  </div>`;
}

function renderScripts(regionName) {
  const adsConfig = {
    brand: BUSINESS.name,
    whatsapp: BUSINESS.whatsappNumber,
    regionName: regionName || 'Çayırova',
    ga4Id: BUSINESS.analytics.ga4Id,
    adsId: BUSINESS.analytics.adsId,
    adsCallConversion: BUSINESS.analytics.adsCallConversion,
    adsWhatsappConversion: BUSINESS.analytics.adsWhatsappConversion
  };

  return `
  <script>window.__SITE_ADS__=${JSON.stringify(adsConfig)};</script>
  <script src="/js/main.js?v=5" defer></script>
  <script src="https://getpin-ads-guard.getpindijital.workers.dev/guard.js?site=${encodeURIComponent(BUSINESS.adsGuardSiteId)}" defer></script>
</body>
</html>`;
}

module.exports = {
  ICONS,
  esc,
  pictureTag,
  renderBreadcrumb,
  breadcrumbSchema,
  faqSchema,
  renderHead,
  renderHeaderNav,
  renderFooter,
  renderStickyActions,
  renderScripts
};
