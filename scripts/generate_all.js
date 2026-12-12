'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ (GEBZE) — TAM SİTE ÜRETİCİ (57 HTML SAYFASI — TEK KAYNAK)
 * Üretilenler:
 *   - index.html
 *   - bolgeler/index.html + 35 x bolgeler/[slug]-oto-cekici.html
 *   - hizmetler/index.html + 9 x hizmetler/[slug].html
 *   - blog/index.html + 5 x blog/[slug].html
 *   - hakkimizda.html, iletisim.html, galeri.html, gizlilik-politikasi.html, 404.html
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const { SITE_URL, BUSINESS, GALLERY_ITEMS, REVIEWS, HOME_FAQS } = require('../data/business');
const { REGIONS } = require('../data/regions');
const { REGIONS_CONTENT_1 } = require('../data/regions-content-1');
const { REGIONS_CONTENT_2 } = require('../data/regions-content-2');
const { REGIONS_CONTENT_3 } = require('../data/regions-content-3');
const { REGIONS_CONTENT_4 } = require('../data/regions-content-4');
const { SERVICES } = require('../data/services');
const { SERVICES_DETAIL } = require('../data/services-detail');
const { BLOG_DETAIL } = require('../data/blog-detail');
const {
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
} = require('./partials');

const ROOT = path.resolve(__dirname, '..');
const ALL_REGION_CONTENT = { ...REGIONS_CONTENT_1, ...REGIONS_CONTENT_2, ...REGIONS_CONTENT_3, ...REGIONS_CONTENT_4 };

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

function writeHtml(relPath, html) {
  const full = path.join(ROOT, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, html, 'utf8');
}

function localBusinessSchema({ canonicalPath, areaServed, locality, includeCatalog = false }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['AutoRepair', 'EmergencyService', 'TowingService'],
    '@id': SITE_URL + '/#organization',
    name: BUSINESS.name,
    alternateName: 'Çayırova Çekici',
    legalName: BUSINESS.legalName,
    url: SITE_URL + canonicalPath,
    logo: SITE_URL + '/images/logo.svg',
    telephone: BUSINESS.phoneTel,
    ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
    image: SITE_URL + '/images/' + BUSINESS.heroImage.base + '.webp',
    hasMap: BUSINESS.maps.shareUrl,
    priceRange: '₺₺',
    currenciesAccepted: 'TRY',
    paymentAccepted: 'Nakit, Havale / EFT',
    openingHours: 'Mo-Su 00:00-23:59',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59'
      }
    ],
    areaServed: areaServed || 'Çayırova ve Gebze, Kocaeli',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: locality || BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.rating.value,
      reviewCount: '380'
    }
  };

  if (includeCatalog) {
    schema.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Çayırova ve Gebze 7/24 Oto Çekici ve Yol Yardım Hizmetleri',
      itemListElement: SERVICES.map(s => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          url: SITE_URL + '/hizmetler/' + s.slug + '.html',
          description: s.cardDesc
        }
      }))
    };
  }
  return schema;
}

function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_URL + '/#website',
    name: BUSINESS.name,
    alternateName: 'Çayırova Çekici',
    url: SITE_URL + '/',
    inLanguage: 'tr-TR',
    publisher: { '@id': SITE_URL + '/#organization' }
  };
}

function serviceSchema(s, canonicalPath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.cardDesc,
    url: SITE_URL + canonicalPath,
    image: SITE_URL + '/images/' + s.img + '.webp',
    provider: { '@id': SITE_URL + '/#organization' },
    areaServed: [
      { '@type': 'City', name: 'Gebze' },
      { '@type': 'City', name: 'Çayırova' },
      { '@type': 'City', name: 'Darıca' },
      { '@type': 'City', name: 'Dilovası' }
    ]
  };
}

function renderFaqBlock(faqs) {
  return `<div class="faq-list">
    ${faqs.map((f, idx) => `
      <div class="faq-item${idx === 0 ? ' is-open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${esc(f.q)}</span>
          ${ICONS.chevronDown}
        </button>
        <div class="faq-a">${esc(f.a)}</div>
      </div>`).join('')}
  </div>`;
}

function renderLightboxModal() {
  return `
  <div id="gallery-lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Saha Operasyonu Görseli">
    <div class="lightbox-inner">
      <button type="button" id="lb-close" class="lightbox-close" aria-label="Kapat">${ICONS.close}</button>
      <img id="lb-img" src="" alt="" width="800" height="600">
      <div id="lb-cap" class="lightbox-caption"></div>
    </div>
  </div>`;
}

const STEPS_COMMON = [
  { num: '01', title: 'Konum & Sabit Fiyat', desc: 'Çayırova oto çekici hattımızı arayın veya WhatsApp’tan konum gönderin; yola çıkmadan net sabit fiyatı anında öğrenin.' },
  { num: '02', title: 'En Yakın Çekici Sevki', desc: 'Çayırova, Şekerpınar, Gebze, GOSB, TEM ve Darıca nöbetçi noktalarımızdan size en yakın oto kurtarma aracımız harekete geçer.' },
  { num: '03', title: 'Sıfır Hasarlı Yükleme', desc: 'Düşük eğimli hidrolik kayar kasa ve tekerlek aparatlarıyla tampona temas etmeden 4 noktadan güvenli sabitleme yapılır.' },
  { num: '04', title: 'Güvenli Teslimat', desc: 'Aracınız Çayırova ve Gebze Oto Sanayi, yetkili servis veya belirttiğiniz adrese özenle indirilerek teslim edilir.' }
];

const WHY_COMMON = [
  { num: '01.', icon: ICONS.clock, title: 'En Yakın Çayırova & Gebze Çekici Ağı', desc: 'Çayırova Merkez, Şekerpınar, Gebze, TEM Gişeleri, D-100, GOSB, Darıca ve Dilovası nöbetçi noktalarımızla uzun süre beklemezsiniz.' },
  { num: '02.', icon: ICONS.truck, title: 'Düşük Eğimli Kayar Kasa Filo', desc: 'Alçak tamponlu, lüks, spor ve elektrikli araçlar için geliştirilmiş hidrolik kayar kasa rampalarla alt takım teması sıfırlanır.' },
  { num: '03.', icon: ICONS.shield, title: 'Telefonda Net Sabit Fiyat', desc: 'Yola çıkmadan önce güzergâh ve araç tipine göre tek net fiyat verilir; yükleme sonrası gece farkı veya sürpriz ek ücret çıkmaz.' },
  { num: '04.', icon: ICONS.pin, title: 'Aparatlı & Kapalı Otopark Donanımı', desc: 'Vitesi P konumunda kilitli otomatik araçlar için tekerlek altı Go-Jak doli aparatları ve alçak tavanlı garaj kurtarıcıları.' },
  { num: '05.', icon: ICONS.phone, title: 'Aracısız Doğrudan 7/24 Ekip', desc: 'Çağrı merkezi bekletmesi olmadan gece 03.00’te dahi doğrudan Çayırova ve Gebze saha operatörümüze ulaşırsınız.' },
  { num: '06.', icon: ICONS.check, title: 'Çayırova & Otoyol Arter Hakimiyeti', desc: 'Çayırova, Şekerpınar, TEM, D-100, Kuzey Marmara, Osmangazi Köprüsü ve tüm OSB giriş prosedürlerine tam hakim deneyimli şoförler.' }
];

function renderServiceCards(list) {
  return list.map(s => `
    <a href="/hizmetler/${s.slug}.html" class="svc-row-card">
      <div class="svc-thumb">
        ${pictureTag(s.img, `${s.name} — ${BUSINESS.name}`)}
      </div>
      <div class="svc-content">
        <h3 class="svc-title">${esc(s.name)}</h3>
        <p class="svc-desc">${esc(s.cardDesc)}</p>
        <ul class="svc-points">
          ${s.bullets.slice(0, 2).map(b => `<li>${ICONS.check}<span>${esc(b)}</span></li>`).join('')}
        </ul>
        <span class="svc-action">
          <span>Hizmeti İncele</span>
          ${ICONS.arrowRight}
        </span>
      </div>
    </a>`).join('');
}

function renderRegionTiles(list, collapsible = false) {
  return list.map((r, idx) => {
    const isExtra = collapsible && idx >= 6;
    return `
      <a href="/bolgeler/${r.slug}-oto-cekici.html" class="region-tile${isExtra ? ' is-hidden' : ''}"${isExtra ? ' data-extra-region="true"' : ''}>
        <div class="region-tile-main">
          <div class="region-tile-head">
            <span class="region-tile-name">${esc(r.name)} Çekici</span>
            <span class="region-tile-status"><span class="live-dot"></span>7/24 Aktif</span>
          </div>
          <span class="region-tile-artery">${esc(r.arteries)}</span>
          <p class="region-tile-desc">${esc(r.shortDesc)}</p>
        </div>
        <div class="region-tile-right">
          <span class="region-eta-pill">${esc(r.eta)}</span>
          <span class="region-tile-arrow">${ICONS.arrowRight}</span>
        </div>
      </a>`;
  }).join('');
}

function renderGalleryTiles(items) {
  return items.map(g => `
    <button type="button" class="gal-tile" data-lightbox-src="/images/${g.img}.webp" data-lightbox-cap="${esc(g.cap)}">
      ${pictureTag(g.img, g.cap)}
      <div class="gal-overlay">${esc(g.cap)}</div>
    </button>`).join('');
}

function renderBlogCards(posts) {
  return posts.map(post => `
    <a href="/blog/${post.slug}.html" class="blog-card">
      <div class="blog-media">
        ${pictureTag(post.img, post.title)}
      </div>
      <div class="blog-body">
        <div class="blog-meta">${esc(post.category)} &middot; ${esc(post.readTime)}</div>
        <h3 class="blog-title">${esc(post.title)}</h3>
        <p class="blog-excerpt">${esc(post.excerpt)}</p>
      </div>
    </a>`).join('');
}

// ============================================================================
// 1. ANA SAYFA (index.html)
// ============================================================================
function buildHome() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }];
  const head = renderHead({
    title: 'Çayırova Oto Çekici | 7/24 Acil Çekici & Oto Kurtarma — 0542 124 54 48',
    description: 'Çayırova oto çekici, Çayırova çekici, oto kurtarma ve 7/24 yol yardım. Şekerpınar, Gebze, GOSB, TEM Otoyolu, E-5, Darıca ve Dilovası’nda kayar kasa hasarsız taşıma: 0542 124 54 48.',
    canonicalPath: '/',
    preloadHero: BUSINESS.heroImage.base,
    jsonLd: [
      localBusinessSchema({ canonicalPath: '/', areaServed: REGIONS.slice(0, 12).map(r => ({ '@type': 'Place', name: r.name })), includeCatalog: true }),
      websiteSchema(),
      breadcrumbSchema(bc),
      faqSchema(HOME_FAQS)
    ]
  });

  const fiveStars = ICONS.star.repeat(5);
  const reviewsHtml = REVIEWS.map(rv => `
    <div class="quote-card">
      <div class="stars-row" aria-label="5 üzerinden 5 yıldız">${fiveStars}</div>
      <p class="quote-text">“${esc(rv.text)}”</p>
      <div class="quote-foot">
        <div>
          <div class="quote-name">${esc(rv.name)}</div>
          <div class="quote-loc">${esc(rv.region)}</div>
        </div>
        <span class="quote-date">${esc(rv.date)}</span>
      </div>
    </div>`).join('');

  const html = `${head}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="hero-studio" aria-label="Çayırova 7/24 Oto Çekici">
      <div class="container hero-split">
        <div class="hero-left">
          <h1 class="hero-title">Çayırova Oto Çekici &amp; <em>7/24 Oto Kurtarma</em> Hizmetleri</h1>
          <p class="hero-lead">
            <strong>Çayırova oto çekici</strong>, <strong>Çayırova çekici</strong>, <strong>en yakın oto kurtarma</strong> ve <strong>7/24 yol yardım</strong> hattında aracısız, doğrudan nöbetçi filo. Çayırova Merkez, Şekerpınar, Gebze, TEM Otoyolu, D-100, GOSB, Darıca ve Dilovası’nda kayar kasa ve aparatlı hasarsız araç taşıma.
          </p>
          <a href="tel:${BUSINESS.phoneTel}" class="inline-call-cta home-mobile-call" data-call-placement="home_hero_mobile_call">
            ${ICONS.phone}<span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
          </a>
          <div class="hero-desktop-actions">
            <a href="tel:${BUSINESS.phoneTel}" class="btn-hero-call" data-call-placement="hero_desktop_call">
              ${ICONS.phone}<span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
            </a>
            <a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="btn-hero-wa btn-send-location" data-region="Çayırova" rel="noopener noreferrer">
              ${ICONS.whatsapp}<span>WhatsApp Konum Gönder</span>
            </a>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-frame">
            ${pictureTag(BUSINESS.heroImage.base, BUSINESS.heroImage.alt, { eager: true })}
          </div>
        </div>
      </div>

      <div class="stat-rail" aria-label="Operasyon İstatistikleri">
        <div class="container stat-rail-grid">
          <div class="stat-cell"><span class="stat-val">7/24 Açık</span><span class="stat-lbl">Kesintisiz Çayırova Nöbetçi Filo</span></div>
          <div class="stat-cell"><span class="stat-val">${REGIONS.length} Bölge</span><span class="stat-lbl">Çayırova, Gebze, TEM &amp; OSB Ağı</span></div>
          <div class="stat-cell"><span class="stat-val">Kayar Kasa</span><span class="stat-lbl">Aparatlı &amp; Sıfır Hasar Taşıma</span></div>
          <div class="stat-cell"><span class="stat-val">${esc(BUSINESS.rating.value)} ★</span><span class="stat-lbl">${esc(BUSINESS.rating.count)} Müşteri Yorumu</span></div>
        </div>
      </div>
    </section>

    <section id="hizmetler" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Uzman Çekici &amp; Yol Yardım Filosu</span>
          <h2 class="sec-title">Çayırova Oto Çekici ve Profesyonel Kurtarma Hizmetlerimiz</h2>
          <p class="sec-desc">Alçak şasili ve lüks otomobillerden kilitli şanzımanlı araçlara, kapalı otopark tahliyesinden OSB ticari filolarına kadar her senaryo için özel donanımlı 7/24 müdahale.</p>
        </div>
        <div class="services-list">${renderServiceCards(SERVICES)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto" aria-label="Nasıl Çalışıyoruz">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">4 Adımda Hızlı Çözüm</span>
          <h2 class="sec-title">Aradığınız Andan Güvenli Teslimata Kadar</h2>
          <p class="sec-desc">Yolda kaldığınız stresli anlarda zaman kaybettirmeden, şeffaf fiyat ve kontrollü ekipman süreciyle yanınızdayız.</p>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section id="bolgeler" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Çayırova &amp; Gebze ${REGIONS.length} Nöbetçi Nokta</span>
          <h2 class="sec-title">En Yakın Çayırova Oto Çekici Hizmet Bölgelerimiz</h2>
          <p class="sec-desc">Çayırova Merkez başta olmak üzere Şekerpınar, Gebze, TEM Otoyolu, D-100, Kuzey Marmara, Osmangazi Köprüsü, GOSB, TOSB, Darıca ve Dilovası genelinde 7/24 en yakın oto çekici ve kurtarma ağı.</p>
        </div>
        <div class="regions-directory">${renderRegionTiles(REGIONS, true)}</div>
        <div class="regions-actions">
          <button type="button" id="toggle-regions-btn" class="btn-dark" data-expanded="false" data-label-more="Tüm Bölgeleri Göster (${REGIONS.length} Bölge)">Tüm Bölgeleri Göster (${REGIONS.length} Bölge)</button>
          <a href="/bolgeler/" class="btn-line"><span>Tüm Bölgeler Dizini</span>${ICONS.arrowRight}</a>
        </div>
      </div>
    </section>

    <section id="neden-biz" class="sec-pearl cv-auto">
      <div class="container why-split">
        <div class="why-sticky">
          <div class="sec-head">
            <span class="sec-kicker">Kurumsal Saha Standartlarımız</span>
            <h2 class="sec-title">Neden ${esc(BUSINESS.name)} Tercih Ediliyor?</h2>
            <p class="sec-desc">Dakik varış, şeffaf ücretlendirme ve sıfır temaslı yükleme disipliniyle Çayırova ve Gebze genelinde 7/24 profesyonel yol yardım sunuyoruz.</p>
          </div>
          <a href="/hakkimizda.html" class="btn-dark"><span>Kurumsal &amp; Filomuz</span>${ICONS.arrowRight}</a>
        </div>
        <div class="why-grid">
          ${WHY_COMMON.map(w => `<div class="why-item"><div class="why-item-top"><span class="why-circle">${w.icon}</span><span class="why-idx">${w.num}</span></div><h3 class="why-title">${esc(w.title)}</h3><p class="why-desc">${esc(w.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section id="galeri" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Gerçek Saha Operasyonları</span>
          <h2 class="sec-title">Çayırova, Gebze, Otoyol ve OSB Kurtarma Karelerimiz</h2>
          <p class="sec-desc">Gece ve gündüz vardiyalarında binek, SUV, lüks ve ticari araçlar için gerçekleştirdiğimiz gerçek çekici operasyonlarından kareler.</p>
        </div>
        <div class="gallery-mosaic">${renderGalleryTiles(GALLERY_ITEMS)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto" aria-label="Müşteri Yorumları">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Google İşletme Profili Değerlendirmeleri</span>
          <h2 class="sec-title">Çayırova &amp; Gebze Sürücülerinin Gerçek Deneyimleri</h2>
        </div>
        <div class="rating-bar"><span class="stars-row" aria-hidden="true">${fiveStars}</span><span>${esc(BUSINESS.rating.value)} / 5.0 Google Puanı &middot; ${esc(BUSINESS.rating.count)} Doğrulanmış Müşteri</span></div>
        <div class="reviews-grid">${reviewsHtml}</div>
      </div>
    </section>

    <section id="rehber" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Çayırova Yol Yardım &amp; Sürücü Rehberi</span>
          <h2 class="sec-title">Çayırova En Yakın Çekici, Otoyol Güvenliği ve Teknik Kılavuz</h2>
        </div>
        <div class="seo-editorial">
          <h3>Çayırova Oto Çekici ve 7/24 Oto Kurtarma Ağımız Hakkında</h3>
          <p>Kocaeli’nin en yoğun sanayi ve ulaşım koridoru olan <a href="/bolgeler/cayirova-oto-cekici.html"><strong>Çayırova</strong></a> ve <a href="/bolgeler/gebze-oto-cekici.html"><strong>Gebze</strong></a>; <a href="/bolgeler/tem-otoyolu-oto-cekici.html"><strong>TEM Otoyolu</strong></a>, <a href="/bolgeler/e5-gebze-oto-cekici.html"><strong>E-5</strong></a>, <a href="/bolgeler/kuzey-marmara-oto-cekici.html"><strong>Kuzey Marmara Otoyolu</strong></a> ve <a href="/bolgeler/osmangazi-koprusu-oto-cekici.html"><strong>Osmangazi Köprüsü</strong></a> kesişiminde her gün yüz binlerce aracın geçtiği kritik bir merkezdir. <strong>${esc(BUSINESS.name)}</strong> olarak <strong>Çayırova oto çekici</strong>, <strong>Çayırova oto kurtarma</strong> ve <strong>7/24 yol yardım</strong> ihtiyaçlarında <a href="/bolgeler/sekerpinar-oto-cekici.html">Şekerpınar</a>, <a href="/bolgeler/gosb-oto-cekici.html">GOSB</a>, <a href="/bolgeler/tosb-oto-cekici.html">TOSB</a>, <a href="/bolgeler/darica-oto-cekici.html">Darıca</a> ve <a href="/bolgeler/dilovasi-oto-cekici.html">Dilovası</a> hattındaki aktif nöbetçi araçlarımızla kesintisiz destek sağlıyoruz.</p>
          <p>Otomatik şanzımanı P konumunda kilitlenen araçlar, elektrikli otomobiller, alçak şasili spor modeller ve kapalı otoparkta mahsur kalan araçlar için standart çekiciler yerine <a href="/hizmetler/kayar-kasa-oto-cekici.html"><strong>kayar kasa oto çekici</strong></a>, <a href="/hizmetler/aparatli-ahtapot-cekici.html"><strong>aparatlı ahtapot çekici</strong></a> ve <a href="/hizmetler/kapali-otopark-cekici.html"><strong>kapalı otopark kurtarıcıları</strong></a> sevk ediyoruz. Aracın çekilmesine gerek kalmayan durumlarda ise 12V/24V korumalı <a href="/hizmetler/aku-takviye.html"><strong>Çayırova akü takviye</strong></a> ve <a href="/hizmetler/lastik-yol-yardim.html"><strong>mobil lastik yol yardım</strong></a> ekibimiz doğrudan bulunduğunuz noktada çözüm sunar.</p>
        </div>
        <div class="blog-grid">${renderBlogCards(BLOG_DETAIL.slice(0, 3))}</div>
      </div>
    </section>

    <section id="sss" class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Sıkça Sorulan Sorular</span>
          <h2 class="sec-title">Çayırova Oto Çekici Hakkında Merak Edilenler</h2>
        </div>
        ${renderFaqBlock(HOME_FAQS)}
      </div>
    </section>

    <section id="iletisim" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">7/24 Kesintisiz İletişim</span>
          <h2 class="sec-title">Çayırova Nöbetçi Çekici Hattı &amp; Merkez Konumu</h2>
          <p class="sec-desc">Günün her saatinde doğrudan saha operatörümüzü arayabilir veya WhatsApp üzerinden konum göndererek 7/24 Çayırova oto çekici ve yol yardım desteği alabilirsiniz.</p>
        </div>
        <div class="contact-grid">
          <div class="contact-panel">
            <div class="contact-row"><span class="contact-ico">${ICONS.phone}</span><div><div class="contact-lbl">7/24 Acil Çekici Hattı</div><a href="tel:${BUSINESS.phoneTel}" class="contact-val" data-call-placement="contact_card_call">${esc(BUSINESS.phoneDisplay)}</a></div></div>
            <div class="contact-row"><span class="contact-ico">${ICONS.whatsapp}</span><div><div class="contact-lbl">WhatsApp Konum &amp; Destek Hattı</div><a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="contact-val btn-send-location" data-region="Çayırova" rel="noopener noreferrer">Anında Konum Paylaş</a></div></div>
            <div class="contact-row"><span class="contact-ico">${ICONS.pin}</span><div><div class="contact-lbl">Merkez İntikal Adresi</div><div class="contact-val">${esc(BUSINESS.address.street)}, ${esc(BUSINESS.address.postalCode)} ${esc(BUSINESS.address.locality)}/${esc(BUSINESS.address.region)}</div></div></div>
            ${BUSINESS.email ? `<div class="contact-row"><span class="contact-ico">${ICONS.mail}</span><div><div class="contact-lbl">Kurumsal E-Posta</div><a href="mailto:${BUSINESS.email}" class="contact-val">${esc(BUSINESS.email)}</a></div></div>` : ''}
            <div class="contact-row"><span class="contact-ico">${ICONS.clock}</span><div><div class="contact-lbl">Çalışma Saatleri</div><div class="contact-val">${esc(BUSINESS.hours)}</div></div></div>
          </div>
          <div class="map-facade">
            <span class="why-circle">${ICONS.pin}</span>
            <h3>Çayırova &amp; Gebze Nöbetçi İntikal Haritası</h3>
            <p>Hızlı sayfa açılışı için harita tek tıkla yüklenir.</p>
            <button type="button" class="btn-map" data-map-embed="${esc(BUSINESS.maps.embedUrl)}">${ICONS.pin}<span>Google Haritasını Yükle</span></button>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderLightboxModal()}
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

  writeHtml('index.html', html);
}

// ============================================================================
// 2. 35 BÖLGE DETAY SAYFASI (bolgeler/[slug]-oto-cekici.html) + DİZİN
// ============================================================================
function buildRegionPages() {
  REGIONS.forEach((r, idx) => {
    const c = ALL_REGION_CONTENT[r.slug];
    if (!c) throw new Error('Eksik bölge içeriği: ' + r.slug);

    const canonicalPath = `/bolgeler/${r.slug}-oto-cekici.html`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmet Bölgeleri', href: '/bolgeler/' },
      { label: r.name }
    ];

    const nearby = REGIONS.filter(x => x.slug !== r.slug).slice(idx % 20, (idx % 20) + 6);
    const nearbyList = nearby.length >= 6 ? nearby : REGIONS.filter(x => x.slug !== r.slug).slice(0, 6);

    const areaLabel = r.name === 'Gebze'
      ? 'Gebze, Kocaeli'
      : (['Çayırova', 'Darıca', 'Dilovası', 'Hereke'].includes(r.name) ? `${r.name}, Kocaeli` : `${r.name}, Gebze, Kocaeli`);

    const regionServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${r.name} 7/24 Oto Çekici ve Oto Kurtarma`,
      serviceType: `${r.name} Oto Çekici`,
      description: c.metaDesc,
      url: SITE_URL + canonicalPath,
      image: SITE_URL + '/images/' + c.heroImg + '.webp',
      provider: { '@id': SITE_URL + '/#organization' },
      areaServed: { '@type': 'Place', name: areaLabel }
    };

    const head = renderHead({
      title: c.metaTitle,
      description: c.metaDesc,
      canonicalPath,
      preloadHero: c.heroImg,
      placeName: areaLabel,
      jsonLd: [
        localBusinessSchema({ canonicalPath, areaServed: areaLabel, locality: r.name }),
        regionServiceSchema,
        breadcrumbSchema(bc),
        faqSchema(c.faqs)
      ]
    });

    const sec0 = c.sections[0];
    const sec1 = c.sections[1];
    const sec2 = c.sections[2];

    const html = `${head}
<body data-theme="cloud-indigo">
${renderHeaderNav(r)}
  <main id="main-content">
    <section class="hero-section" aria-label="${esc(r.name)} Oto Çekici">
      <div class="container hero-split">
        <div class="hero-left">
          ${renderBreadcrumb(bc)}
          <h1 class="hero-title">${esc(r.name)} Çekici &amp; <em>${esc(r.name)} Oto Kurtarma</em></h1>
          <p class="hero-lead">${esc(c.lead)}</p>
          <a href="tel:${BUSINESS.phoneTel}" class="inline-call-cta" data-call-placement="hero_orta_arama_butonu">
            ${ICONS.phone}
            <span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
          </a>
        </div>
        <div class="hero-right">
          <div class="hero-frame">
            ${pictureTag(c.heroImg, `${r.name} 7/24 oto çekici ve oto kurtarma operasyonu — ${BUSINESS.name}`, { eager: true })}
          </div>
        </div>
      </div>

      <div class="container">
        <div class="trust-strip" aria-label="${esc(r.name)} Güvenceleri">
          <div class="trust-pill">${ICONS.clock}<span>${esc(r.eta)} Ortalama Varış</span></div>
          <div class="trust-pill">${ICONS.truck}<span>Kayar Kasa Platform</span></div>
          <div class="trust-pill">${ICONS.shield}<span>Telefonda Sabit Fiyat</span></div>
          <div class="trust-pill">${ICONS.check}<span>Aparatlı Sıfır Hasar</span></div>
          <div class="trust-pill">${ICONS.phone}<span>7/24 Doğrudan Ekip</span></div>
        </div>
      </div>
    </section>

    <section class="sec-white">
      <div class="container prose-layout">
        <article class="article-body">
          <h2>${esc(sec0.h2)}</h2>
          ${sec0.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}

          <!-- SAYFA ORTASI ARAMA BUTONU (KULLANICI TALEBİ — TASARIMLA UYUMLU) -->
          <div class="midpage-call-box">
            <div class="midpage-call-copy">
              <strong>${esc(r.name)} Bölgesinde Acil Çekici mi Lazım?</strong>
              <span>7/24 doğrudan saha operatörümüze ulaşın, net sabit fiyat alın.</span>
            </div>
            <a href="tel:${BUSINESS.phoneTel}" class="inline-call-cta" data-call-placement="sayfa_ortasi_arama_butonu">
              ${ICONS.phone}
              <span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
            </a>
          </div>

          <h2>${esc(sec1.h2)}</h2>
          ${sec1.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}

          <div class="field-card">
            <div class="field-card-media">
              ${pictureTag(c.heroImg, `${r.name} saha kurtarma kaydı`)}
            </div>
            <div class="field-card-body">
              <strong>${esc(r.name)} Saha Operasyon Notu:</strong> ${esc(c.fieldNote)}
            </div>
          </div>

          <h2>${esc(sec2.h2)}</h2>
          ${sec2.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}

          <h3>${esc(r.name)} Taşınan Araç Tipleri &amp; Kullanılan Donanım</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Araç Segmenti</th><th>Kullanılan Donanım</th><th>Güvenlik Standardı</th></tr>
              </thead>
              <tbody>
                <tr><td>Binek / Sedan / Spor</td><td>Düşük açılı hidrolik kayar kasa</td><td>Tampon temassız 4 nokta tekerlek kayışı</td></tr>
                <tr><td>SUV / 4x4 / Elektrikli</td><td>Go-Jak doli &amp; düz platform</td><td>Sürüklemesiz aktarma organı koruması</td></tr>
                <tr><td>Motosiklet / Scooter</td><td>Ön tekerlek kıskacı &amp; yumuşak sapan</td><td>Grenaj koruyucu dik sabitleme</td></tr>
                <tr><td>Panelvan / Hafif Ticari</td><td>Uzun şasi ağır hizmet platform</td><td>Yüksek tonajlı spanzet kilitleme</td></tr>
              </tbody>
            </table>
          </div>

          <div class="midpage-call-box">
            <div class="midpage-call-copy">
              <strong>${esc(r.name)} En Yakın Çekiciyi Hemen Yönlendirelim</strong>
              <span>Tek tıkla arayın, doğrudan nöbetçi saha ekibimize bağlanın.</span>
            </div>
            <a href="tel:${BUSINESS.phoneTel}" class="inline-call-cta" data-call-placement="sayfa_alt_arama_butonu">
              ${ICONS.phone}
              <span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
            </a>
          </div>
        </article>

        <aside class="sidebar-stack">
          <div class="sidebar-card">
            <h3>${esc(r.name)} Çekici Hizmetleri</h3>
            <div class="sidebar-links">
              ${SERVICES.slice(0, 6).map(s => `<a href="/hizmetler/${s.slug}.html">${esc(r.name)} ${esc(s.shortName)}</a>`).join('')}
            </div>
          </div>
          <div class="sidebar-card">
            <h3>Yakın Hizmet Bölgeleri</h3>
            <div class="sidebar-links">
              ${nearbyList.map(n => `<a href="/bolgeler/${n.slug}-oto-cekici.html">${esc(n.name)} Çekici</a>`).join('')}
            </div>
          </div>
          <div class="sidebar-card">
            <h3>Sürücü Rehberi</h3>
            <div class="sidebar-links">
              <a href="/blog/gebze-en-yakin-oto-cekici-rehberi.html">En Yakın Çekici Rehberi</a>
              <a href="/blog/otomatik-vites-ve-elektrikli-arac-nasil-cekilir.html">Otomatik Araç Çekim Kılavuzu</a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">${esc(r.name)} Yerel Hizmet Ağı</span>
          <h2 class="sec-title">${esc(r.name)} Oto Çekici &amp; Yol Yardım Çözümleri</h2>
          <p class="sec-desc"><strong>${esc(r.name)} en yakın çekici</strong>, <strong>${esc(r.name)} oto kurtarma</strong> ve <strong>${esc(r.name)} 7/24 yol yardım</strong> kapsamında ${esc(r.arteries)} güzergâhında sunduğumuz tüm uzman hizmetler:</p>
        </div>
        <div class="kw-service-grid">
          ${SERVICES.map(s => `<a href="/hizmetler/${s.slug}.html" class="kw-service-chip"><span>${esc(r.name)} ${esc(s.shortName)}</span>${ICONS.arrowRight}</a>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">${esc(r.name)} Operasyon Süreci</span>
          <h2 class="sec-title">${esc(r.name)} Çekici Nasıl Çalışıyor?</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">${esc(r.name)} Saha Standartları</span>
          <h2 class="sec-title">Neden ${esc(r.name)} İçin ${esc(BUSINESS.name)}?</h2>
        </div>
        <div class="why-grid">
          ${WHY_COMMON.map(w => `<div class="why-item"><div class="why-item-top"><span class="why-circle">${w.icon}</span><span class="why-idx">${w.num}</span></div><h3 class="why-title">${esc(w.title)}</h3><p class="why-desc">${esc(w.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">${esc(r.name)} Sıkça Sorulan Sorular</span>
          <h2 class="sec-title">${esc(r.name)} Çekici Hakkında Merak Edilenler</h2>
        </div>
        ${renderFaqBlock(c.faqs)}
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Komşu Hizmet Bölgeleri</span>
          <h2 class="sec-title">${esc(r.name)} Çevresindeki Diğer Nöbetçi Noktalar</h2>
        </div>
        <div class="regions-directory">${renderRegionTiles(nearbyList, false)}</div>
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions(r.name)}
${renderScripts(r.name)}`;

    writeHtml(`bolgeler/${r.slug}-oto-cekici.html`, html);
  });

  // Regions Index Page
  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmet Bölgeleri' }];
  const regIndexFaqs = HOME_FAQS.slice(0, 5);
  const headIdx = renderHead({
    title: `Çayırova & Gebze Çekici Hizmet Bölgeleri | ${REGIONS.length} Nöbetçi Nokta`,
    description: `Çayırova, Şekerpınar, Gebze, GOSB, TEM Otoyolu, D-100, Darıca, Dilovası, Kuzey Marmara ve ${REGIONS.length} farklı noktada 7/24 en yakın oto çekici.`,
    canonicalPath: '/bolgeler/',
    jsonLd: [localBusinessSchema({ canonicalPath: '/bolgeler/' }), breadcrumbSchema(bcIdx), faqSchema(regIndexFaqs)]
  });

  const idxHtml = `${headIdx}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcIdx)}
        <h1>Çayırova &amp; Gebze Oto Çekici Hizmet Bölgelerimiz (${REGIONS.length} Bölge)</h1>
        <p class="hero-lead">Çayırova ve Gebze’nin tüm mahalleleri, organize sanayi bölgeleri (GOSB, TOSB, Güzeller OSB, İMES), TEM Otoyolu, D-100, Kuzey Marmara ve Osmangazi Köprüsü geçişlerinde 7/24 nöbetçi çekici filomuzla hizmetinizdeyiz.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container">
        <div class="regions-directory">${renderRegionTiles(REGIONS, false)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">4 Adımda İntikal</span>
          <h2 class="sec-title">Bölgelerimizde Nasıl Çalışıyoruz?</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Saha Operasyonları</span>
          <h2 class="sec-title">Gerçek Kurtarma Karelerimiz</h2>
        </div>
        <div class="gallery-mosaic">${renderGalleryTiles(GALLERY_ITEMS.slice(0, 3))}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Bölge SSS</span>
          <h2 class="sec-title">Bölgesel Çekici Hizmetleri Hakkında</h2>
        </div>
        ${renderFaqBlock(regIndexFaqs)}
      </div>
    </section>
  </main>
${renderLightboxModal()}
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

  writeHtml('bolgeler/index.html', idxHtml);
}

// ============================================================================
// 3. 9 HİZMET DETAY SAYFASI (hizmetler/[slug].html) + DİZİN (Üst Hero CTA YOK!)
// ============================================================================
function buildServicePages() {
  SERVICES.forEach(s => {
    const d = SERVICES_DETAIL[s.slug];
    if (!d) throw new Error('Eksik hizmet detayı: ' + s.slug);

    const canonicalPath = `/hizmetler/${s.slug}.html`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmetlerimiz', href: '/hizmetler/' },
      { label: s.name }
    ];

    const head = renderHead({
      title: d.metaTitle,
      description: d.metaDesc,
      canonicalPath,
      preloadHero: s.img,
      jsonLd: [localBusinessSchema({ canonicalPath }), serviceSchema(s, canonicalPath), breadcrumbSchema(bc), faqSchema(d.faqs)]
    });

    const html = `${head}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <!-- Kural 2.2.4: Hizmet detay sayfalarında üst hero CTA butonu yer almaz -->
    <section class="page-intro-hero">
      <div class="container hero-split">
        <div class="hero-left">
          ${renderBreadcrumb(bc)}
          <span class="region-eta-chip">${esc(s.tag)}</span>
          <h1 class="hero-title">${esc(s.name)} — <em>Çayırova &amp; Gebze 7/24</em></h1>
          <p class="hero-lead">${esc(d.lead)}</p>
        </div>
        <div class="hero-right">
          <div class="hero-frame">
            ${pictureTag(s.img, `${s.name} — ${BUSINESS.name}`, { eager: true })}
          </div>
        </div>
      </div>
    </section>

    <section class="sec-white">
      <div class="container prose-layout">
        <article class="article-body">
          <h2>${esc(s.name)} Teknik Detayları ve Saha Senaryoları</h2>
          ${d.scenarios.map(p => `<p>${esc(p)}</p>`).join('')}

          ${(d.deepDive || []).map(sec => `<h2>${esc(sec.h2)}</h2>${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}`).join('')}

          <h2>${esc(d.equipmentTitle)}</h2>
          <ul>
            ${d.equipmentPoints.map(pt => `<li>${ICONS.check}<span>${esc(pt)}</span></li>`).join('')}
          </ul>

          <h2>Adım Adım ${esc(s.shortName)} Sürecimiz</h2>
          <div class="timeline-grid" style="margin: 18px 0 24px;">
            ${d.steps.map((st, i) => `<div class="tl-item"><span class="tl-num">0${i + 1}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
          </div>

          <h2>Şeffaf Ücretlendirme Kriterleri</h2>
          <div class="callout-box">${esc(d.pricingNote)}</div>
        </article>

        <aside class="sidebar-stack">
          <div class="sidebar-card">
            <h3>Diğer Hizmetlerimiz</h3>
            <div class="sidebar-links">
              ${SERVICES.filter(x => x.slug !== s.slug).map(x => `<a href="/hizmetler/${x.slug}.html">${esc(x.shortName)}</a>`).join('')}
            </div>
          </div>
          <div class="sidebar-card">
            <h3>Hizmet Verilen Bölgeler</h3>
            <div class="sidebar-links">
              ${REGIONS.slice(0, 8).map(r => `<a href="/bolgeler/${r.slug}-oto-cekici.html">${esc(r.name)}</a>`).join('')}
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">${esc(s.shortName)} SSS</span>
          <h2 class="sec-title">Sıkça Sorulan Sorular</h2>
        </div>
        ${renderFaqBlock(d.faqs)}
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

    writeHtml(`hizmetler/${s.slug}.html`, html);
  });

  // Services Index (No top CTA buttons per Rule 2.2.4!)
  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmetlerimiz' }];
  const svcFaqs = HOME_FAQS.slice(0, 5);
  const headIdx = renderHead({
    title: 'Çayırova Oto Çekici & Yol Yardım Hizmetlerimiz | 7/24 Çekici',
    description: 'Kayar kasa oto çekici, kazalı oto kurtarma, aparatlı ahtapot çekici, kapalı otopark çekici, akü takviye, mobil lastik ve ticari filo çözümleri.',
    canonicalPath: '/hizmetler/',
    jsonLd: [localBusinessSchema({ canonicalPath: '/hizmetler/' }), breadcrumbSchema(bcIdx), faqSchema(svcFaqs)]
  });

  const idxHtml = `${headIdx}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcIdx)}
        <h1>Çayırova Oto Çekici &amp; Yol Yardım Hizmetlerimiz</h1>
        <p class="hero-lead">Her araç tipine ve arıza senaryosuna özel donanımlı kayar kasa, ahtapot vinç, alçak tavan otopark kurtarıcısı ve 12V/24V mobil yol yardım filomuzla 7/24 yanınızdayız.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container">
        <div class="services-list">${renderServiceCards(SERVICES)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Operasyon Akışı</span>
          <h2 class="sec-title">Nasıl Çalışıyoruz?</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Saha Güvenceleri</span>
          <h2 class="sec-title">Neden ${esc(BUSINESS.name)}?</h2>
        </div>
        <div class="why-grid">
          ${WHY_COMMON.map(w => `<div class="why-item"><div class="why-item-top"><span class="why-circle">${w.icon}</span><span class="why-idx">${w.num}</span></div><h3 class="why-title">${esc(w.title)}</h3><p class="why-desc">${esc(w.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Hizmet SSS</span>
          <h2 class="sec-title">Hizmetlerimiz Hakkında Sıkça Sorulanlar</h2>
        </div>
        ${renderFaqBlock(svcFaqs)}
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

  writeHtml('hizmetler/index.html', idxHtml);
}

// ============================================================================
// 4. 5 BLOG YAZISI (blog/[slug].html) + BLOG DİZİNİ (blog/index.html)
// ============================================================================
function buildBlogPages() {
  BLOG_DETAIL.forEach(post => {
    const canonicalPath = `/blog/${post.slug}.html`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Sürücü Rehberi', href: '/blog/' },
      { label: post.title }
    ];

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDesc,
      image: SITE_URL + '/images/' + post.img + '.webp',
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Organization', name: BUSINESS.name },
      publisher: { '@type': 'Organization', name: BUSINESS.name }
    };

    const head = renderHead({
      title: post.metaTitle,
      description: post.metaDesc,
      canonicalPath,
      preloadHero: post.img,
      jsonLd: [articleSchema, breadcrumbSchema(bc), faqSchema(post.faqs)]
    });

    const tocHtml = `<div class="toc-box">
      <strong>İçindekiler</strong>
      <ol>${post.sections.map((sec, i) => `<li><a href="#${esc(sec.id)}">${i + 1}. ${esc(sec.h2)}</a></li>`).join('')}</ol>
    </div>`;

    const sectionsHtml = post.sections.map(sec => `
      <h2 id="${esc(sec.id)}">${esc(sec.h2)}</h2>
      ${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
      ${sec.callout ? `<div class="callout-box">${esc(sec.callout)}</div>` : ''}`).join('');

    const tableHtml = post.table ? `
      <h3>${esc(post.table.caption)}</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${post.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${post.table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : '';

    const html = `${head}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container hero-split">
        <div class="hero-left">
          ${renderBreadcrumb(bc)}
          <span class="region-eta-chip">${esc(post.category)} &middot; ${esc(post.readTime)}</span>
          <h1 class="hero-title">${esc(post.title)}</h1>
          <p class="hero-lead">${esc(post.excerpt)}</p>
        </div>
        <div class="hero-right">
          <div class="hero-frame">
            ${pictureTag(post.img, post.title, { eager: true })}
          </div>
        </div>
      </div>
    </section>

    <section class="sec-white">
      <div class="container prose-layout">
        <article class="article-body">
          ${tocHtml}
          ${sectionsHtml}
          ${tableHtml}
        </article>

        <aside class="sidebar-stack">
          <div class="sidebar-card">
            <h3>İlgili Hizmetler</h3>
            <div class="sidebar-links">
              ${SERVICES.slice(0, 6).map(s => `<a href="/hizmetler/${s.slug}.html">${esc(s.shortName)}</a>`).join('')}
            </div>
          </div>
          <div class="sidebar-card">
            <h3>Popüler Hizmet Bölgeleri</h3>
            <div class="sidebar-links">
              ${REGIONS.slice(0, 6).map(r => `<a href="/bolgeler/${r.slug}-oto-cekici.html">${esc(r.name)}</a>`).join('')}
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Rehber SSS</span>
          <h2 class="sec-title">Sıkça Sorulan Sorular</h2>
        </div>
        ${renderFaqBlock(post.faqs)}
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Diğer Sürücü Rehberleri</span>
          <h2 class="sec-title">İlginizi Çekebilecek Yol Yardım Kılavuzları</h2>
        </div>
        <div class="blog-grid">${renderBlogCards(BLOG_DETAIL.filter(b => b.slug !== post.slug).slice(0, 3))}</div>
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

    writeHtml(`blog/${post.slug}.html`, html);
  });

  // Blog Index
  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Sürücü Rehberi' }];
  const blogFaqs = HOME_FAQS.slice(0, 4);
  const headIdx = renderHead({
    title: 'Sürücü Rehberi & Yol Yardım Blogu | Çayırova Oto Çekici',
    description: 'Çayırova ve Gebze oto çekici rehberi, otomatik ve elektrikli araç çekim kuralları, TEM otoyol güvenliği ve yerinde akü takviye kılavuzları.',
    canonicalPath: '/blog/',
    jsonLd: [localBusinessSchema({ canonicalPath: '/blog/' }), breadcrumbSchema(bcIdx), faqSchema(blogFaqs)]
  });

  const idxHtml = `${headIdx}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcIdx)}
        <h1>Sürücü Rehberi &amp; Yol Yardım Kılavuzları</h1>
        <p class="hero-lead">Yolda kaldığınızda doğru güvenlik adımlarını atmanız, aracınızı hasarsız taşıtmanız ve Çayırova ile Gebze’de en hızlı çözümü bulmanız için teknik saha rehberlerimiz.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container">
        <div class="blog-grid">${renderBlogCards(BLOG_DETAIL)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">İlk 5 Dakika Kuralı</span>
          <h2 class="sec-title">Yolda Arıza Anında Güvenlik Adımları</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Rehber SSS</span>
          <h2 class="sec-title">Yol Yardım Hakkında Sık Sorulanlar</h2>
        </div>
        ${renderFaqBlock(blogFaqs)}
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;

  writeHtml('blog/index.html', idxHtml);
}

// ============================================================================
// 5. KURUMSAL & STATİK SAYFALAR (hakkimizda, galeri, iletisim, gizlilik, 404)
// ============================================================================
function buildStaticPages() {
  // --- HAKKIMIZDA (8 Modern Blok) ---
  const bcAbout = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hakkımızda' }];
  const aboutFaqs = HOME_FAQS.slice(0, 5);
  const fleet = [
    { num: '01.', icon: ICONS.truck, title: 'Hidrolik Kayar Kasa Çekiciler', desc: 'Alçak şasili binek, spor ve SUV araçlar için sıfır eğimli ve tampon temassız yükleme platformu.' },
    { num: '02.', icon: ICONS.shield, title: 'Ahtapot & Vinç Donanımlı Kurtarıcılar', desc: 'Şanzımanı kilitli veya yürür aksamı hasarlı araçlar için tekerlek askılı ve vinç destekli tahliye.' },
    { num: '03.', icon: ICONS.pin, title: 'Alçak Tavanlı Kapalı Otopark Araçları', desc: 'AVM, rezidans ve site garajlarının dar rampalarına uyumlu kompakt alçak kabinli kurtarıcılar.' },
    { num: '04.', icon: ICONS.check, title: 'Ticari & OSB Uzun Şasi Platformlar', desc: 'GOSB, TOSB ve Dilovası’nda panelvan, servis minibüsü ve kamyonetlere özel ağır hizmet kasası.' },
    { num: '05.', icon: ICONS.clock, title: 'Mobil Akü Booster & Lastik Ekipmanı', desc: '12V/24V beyin korumalı dijital booster cihazları ve hidrolik kriko takımıyla yerinde çözüm.' }
  ];

  const aboutHtml = `${renderHead({
    title: 'Hakkımızda & Modern Çekici Filomuz | Çayırova Oto Çekici',
    description: 'Çayırova ve Gebze 7/24 oto çekici ve oto kurtarma filomuz, kayar kasa, ahtapot ve kapalı otopark donanım standartlarımız hakkında detaylı bilgi.',
    canonicalPath: '/hakkimizda.html',
    jsonLd: [localBusinessSchema({ canonicalPath: '/hakkimizda.html' }), breadcrumbSchema(bcAbout), faqSchema(aboutFaqs)]
  })}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcAbout)}
        <span class="region-eta-chip">Çayırova &amp; Gebze 7/24 Nöbetçi Çekici Filosu</span>
        <h1>${esc(BUSINESS.name)} — Profesyonel Oto Kurtarma &amp; Filo Standartlarımız</h1>
        <p class="hero-lead">Çayırova, Şekerpınar, Gebze, TEM, D-100, Kuzey Marmara, Osmangazi Köprüsü ve tüm organize sanayi bölgelerinde dürüst esnaflık, telefonda net sabit fiyat ve hasarsız araç taşıma ilkesiyle 7/24 hizmet veriyoruz.</p>
      </div>
    </section>

    <div class="stat-rail">
      <div class="container stat-rail-grid">
        <div class="stat-cell"><span class="stat-val">${esc(BUSINESS.foundedYears)} Yıl</span><span class="stat-lbl">Saha &amp; Operasyon Tecrübesi</span></div>
        <div class="stat-cell"><span class="stat-val">7/24</span><span class="stat-lbl">Kesintisiz Nöbetçi Kadro</span></div>
        <div class="stat-cell"><span class="stat-val">${REGIONS.length} Bölge</span><span class="stat-lbl">Çayırova &amp; Gebze Kapsama</span></div>
        <div class="stat-cell"><span class="stat-val">${esc(BUSINESS.rating.value)} ★</span><span class="stat-lbl">Müşteri Memnuniyeti</span></div>
      </div>
    </div>

    <section class="sec-white">
      <div class="container about-split">
        <div class="article-body">
          <h2>Biz Kimiz &amp; Neden Çayırova ve Gebze’de Fark Yaratıyoruz?</h2>
          <p>${esc(BUSINESS.legalName)} olarak Çayırova ve Gebze’nin yoğun sanayi, otoyol ve şehir içi trafiğinde yolda kalan sürücülerin yaşadığı stresi çok iyi biliyoruz. Amacımız yalnızca aracı bir noktadan diğerine götürmek değil; aradığınız ilk saniyeden teslimata kadar şeffaf, hızlı ve tek çiziksiz bir kurtarma deneyimi sunmaktır.</p>
          <p>Aracısız çalışan kendi nöbetçi ekibimiz sayesinde telefonda verdiğimiz sabit fiyat dışında sonradan sürpriz masraf talep etmiyor, her araç tipine uygun modern hidrolik donanımla sahaya çıkıyoruz.</p>
        </div>
        <div class="about-media">
          ${pictureTag(BUSINESS.heroImage.base, `${BUSINESS.name} modern çekici filosu`)}
        </div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Donanım Altyapımız</span>
          <h2 class="sec-title">Modern Araç Filomuz &amp; Teknik Ekipmanlar</h2>
        </div>
        <div class="why-grid">
          ${fleet.map(f => `<div class="why-item"><div class="why-item-top"><span class="why-circle">${f.icon}</span><span class="why-idx">${f.num}</span></div><h3 class="why-title">${esc(f.title)}</h3><p class="why-desc">${esc(f.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Operasyon Süreci</span>
          <h2 class="sec-title">4 Aşamalı Standart Kurtarma Akışımız</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Saha Operasyonları</span>
          <h2 class="sec-title">Gerçek Kurtarma Karelerimiz</h2>
        </div>
        <div class="gallery-mosaic">${renderGalleryTiles(GALLERY_ITEMS.slice(0, 3))}</div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Kurumsal SSS</span>
          <h2 class="sec-title">Merak Edilen Sorular</h2>
        </div>
        ${renderFaqBlock(aboutFaqs)}
      </div>
    </section>
  </main>
${renderLightboxModal()}
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;
  writeHtml('hakkimizda.html', aboutHtml);

  // --- GALERİ ---
  const bcGal = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Galeri' }];
  const galFaqs = HOME_FAQS.slice(0, 4);
  const galHtml = `${renderHead({
    title: 'Saha Operasyonları Galerisi | Çayırova Oto Çekici',
    description: 'Çayırova, Şekerpınar, Gebze, TEM, D-100, GOSB ve Darıca’da gerçekleştirdiğimiz kayar kasa, ahtapot ve ticari çekici operasyonlarından gerçek kareler.',
    canonicalPath: '/galeri.html',
    jsonLd: [localBusinessSchema({ canonicalPath: '/galeri.html' }), breadcrumbSchema(bcGal), faqSchema(galFaqs)]
  })}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcGal)}
        <h1>Gerçek Saha Operasyonları &amp; Çekici Galerimiz</h1>
        <p class="hero-lead">Çayırova, Gebze, TEM Otoyolu, D-100 ve organize sanayi bölgelerinde gece gündüz gerçekleştirdiğimiz sıfır hasarlı araç taşıma ve kurtarma çalışmalarımız.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container">
        <div class="gallery-mosaic">${renderGalleryTiles(GALLERY_ITEMS)}</div>
      </div>
    </section>

    <section class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Hasarsız Yükleme</span>
          <h2 class="sec-title">4 Noktadan Sabitleme ve Operasyon Sürecimiz</h2>
        </div>
        <div class="timeline-grid">
          ${STEPS_COMMON.map(st => `<div class="tl-item"><span class="tl-num">${st.num}</span><h3 class="tl-title">${esc(st.title)}</h3><p class="tl-desc">${esc(st.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Galeri &amp; Güvenlik SSS</span>
          <h2 class="sec-title">Araç Güvenliği Hakkında Sorular</h2>
        </div>
        ${renderFaqBlock(galFaqs)}
      </div>
    </section>
  </main>
${renderLightboxModal()}
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;
  writeHtml('galeri.html', galHtml);

  // --- İLETİŞİM ---
  const bcContact = [{ label: 'Ana Sayfa', href: '/' }, { label: 'İletişim' }];
  const contactHtml = `${renderHead({
    title: 'İletişim & 7/24 Çayırova Oto Çekici Telefonu | Çayırova Oto Çekici',
    description: 'Çayırova ve Gebze 7/24 acil oto çekici telefon numarası, WhatsApp konum hattı ve merkez intikal konumu.',
    canonicalPath: '/iletisim.html',
    jsonLd: [localBusinessSchema({ canonicalPath: '/iletisim.html' }), breadcrumbSchema(bcContact)]
  })}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcContact)}
        <h1>7/24 Çayırova Oto Çekici İletişim &amp; Konum</h1>
        <p class="hero-lead">Günün her saatinde doğrudan saha operatörümüzü arayabilir veya WhatsApp üzerinden canlı konumunuzu göndererek en yakın çekiciyi hemen çağırabilirsiniz.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container contact-grid">
        <div class="contact-panel">
          <div class="contact-row"><span class="contact-ico">${ICONS.phone}</span><div><div class="contact-lbl">7/24 Acil Çekici Hattı</div><a href="tel:${BUSINESS.phoneTel}" class="contact-val" data-call-placement="contact_page_call">${esc(BUSINESS.phoneDisplay)}</a></div></div>
          <div class="contact-row"><span class="contact-ico">${ICONS.whatsapp}</span><div><div class="contact-lbl">WhatsApp Konum Hattı</div><a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="contact-val btn-send-location" data-region="Çayırova" rel="noopener noreferrer">Anında Konum Paylaş</a></div></div>
          <div class="contact-row"><span class="contact-ico">${ICONS.pin}</span><div><div class="contact-lbl">Merkez İntikal Adresi</div><div class="contact-val">${esc(BUSINESS.address.street)}, ${esc(BUSINESS.address.postalCode)} ${esc(BUSINESS.address.locality)}/${esc(BUSINESS.address.region)}</div></div></div>
          ${BUSINESS.email ? `<div class="contact-row"><span class="contact-ico">${ICONS.mail}</span><div><div class="contact-lbl">Kurumsal E-Posta</div><a href="mailto:${BUSINESS.email}" class="contact-val">${esc(BUSINESS.email)}</a></div></div>` : ''}
          <div class="contact-row"><span class="contact-ico">${ICONS.clock}</span><div><div class="contact-lbl">Çalışma Saatleri</div><div class="contact-val">${esc(BUSINESS.hours)}</div></div></div>
        </div>
        <div class="map-facade">
          <span class="why-circle">${ICONS.pin}</span>
          <h3>Çayırova &amp; Gebze Nöbetçi İntikal Haritası</h3>
          <p>Hızlı sayfa açılışı için harita tek tıkla yüklenir.</p>
          <button type="button" class="btn-map" data-map-embed="${esc(BUSINESS.maps.embedUrl)}">${ICONS.pin}<span>Google Haritasını Yükle</span></button>
        </div>
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;
  writeHtml('iletisim.html', contactHtml);

  // --- GİZLİLİK & KVKK POLİTİKASI ---
  const bcKvkk = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Gizlilik & KVKK Politikası' }];
  const kvkkHtml = `${renderHead({
    title: 'Gizlilik, Çerez ve KVKK Aydınlatma Metni | Çayırova Oto Çekici',
    description: '6698 sayılı KVKK kapsamında kişisel verilerin korunması, çerez kullanımı ve gizlilik politikamız.',
    canonicalPath: '/gizlilik-politikasi.html',
    jsonLd: [localBusinessSchema({ canonicalPath: '/gizlilik-politikasi.html' }), breadcrumbSchema(bcKvkk)]
  })}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container">
        ${renderBreadcrumb(bcKvkk)}
        <h1>Gizlilik, KVKK ve Çerez Politikası</h1>
        <p class="hero-lead">${esc(BUSINESS.legalName)} olarak ziyaretçilerimizin ve müşterilerimizin kişisel verilerinin gizliliğine ve 6698 sayılı Kişisel Verilerin Korunması Kanunu’na (KVKK) tam uyum sağlıyoruz.</p>
      </div>
    </section>

    <section class="sec-white">
      <div class="container">
        <article class="article-body" style="max-width: 820px;">
          <h2>1. Veri Sorumlusu Bilgileri</h2>
          <p><strong>Ticari Unvan:</strong> ${esc(BUSINESS.legalName)}<br>
          <strong>Adres:</strong> ${esc(BUSINESS.address.street)}, ${esc(BUSINESS.address.postalCode)} ${esc(BUSINESS.address.locality)}/${esc(BUSINESS.address.region)}<br>
          ${BUSINESS.email ? `<strong>E-Posta:</strong> <a href="mailto:${BUSINESS.email}">${esc(BUSINESS.email)}</a><br>` : ''}
          <strong>Telefon:</strong> <a href="tel:${BUSINESS.phoneTel}">${esc(BUSINESS.phoneDisplay)}</a></p>

          <h2>2. Kişisel Verilerin İşlenme Amaçları</h2>
          <p>Telefon veya WhatsApp üzerinden bizimle paylaştığınız iletişim numarası, konum bilgisi ve araç tipi bilgileri; yalnızca talep ettiğiniz oto çekici, oto kurtarma ve yol yardım hizmetinin eksiksiz yerine getirilmesi, en yakın saha aracının yönlendirilmesi ve yasal yükümlülüklerin ifası amacıyla işlenir.</p>

          <h2>3. Çerezler ve Analitik Güvenlik</h2>
          <p>Web sitemizde kullanıcı deneyimini iyileştirmek, site performansını ölçmek ve reklam güvenliğini (geçersiz tıklama koruması) sağlamak amacıyla zorunlu teknik çerezler ve anonimleştirilmiş performans ölçüm araçları kullanılmaktadır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman yönetebilirsiniz.</p>

          <h2>4. KVKK Kapsamındaki Haklarınız</h2>
          <p>6698 sayılı Kanun’un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Başvurularınızı <a href="tel:${BUSINESS.phoneTel}">${esc(BUSINESS.phoneDisplay)}</a> hattımız veya açık adresimiz üzerinden iletebilirsiniz.</p>
        </article>
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;
  writeHtml('gizlilik-politikasi.html', kvkkHtml);

  // --- 404 ---
  const html404 = `${renderHead({
    title: 'Sayfa Bulunamadı (404) | Çayırova Oto Çekici',
    description: 'Aradığınız sayfa bulunamadı. Çayırova ve Gebze 7/24 acil oto çekici için hemen arayabilir veya ana sayfaya dönebilirsiniz.',
    canonicalPath: '',
    noindex: true
  })}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}
  <main id="main-content">
    <section class="page-intro-hero">
      <div class="container" style="text-align:center; padding: 48px 0;">
        <h1>404 — Aradığınız Sayfa Bulunamadı</h1>
        <p class="hero-lead" style="margin: 14px auto 26px;">Sayfa taşınmış veya kaldırılmış olabilir. Çayırova ve Gebze’de acil çekiciye ihtiyacınız varsa hemen arayabilir ya da ana sayfaya dönebilirsiniz.</p>
        <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">
          <a href="tel:${BUSINESS.phoneTel}" class="btn-dark">${ICONS.phone}<span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span></a>
          <a href="/" class="btn-line"><span>Ana Sayfaya Dön</span>${ICONS.arrowRight}</a>
        </div>
      </div>
    </section>
  </main>
${renderFooter()}
${renderStickyActions('Çayırova')}
${renderScripts('Çayırova')}`;
  writeHtml('404.html', html404);
}

// ============================================================================
// ÇALIŞTIR
// ============================================================================
buildHome();
buildRegionPages();
buildServicePages();
buildBlogPages();
buildStaticPages();

const totalPages = 1 + 1 + REGIONS.length + 1 + SERVICES.length + 1 + BLOG_DETAIL.length + 5;
console.log(`✅ Toplam ${totalPages} HTML sayfası Tek Kaynak mimarisiyle başarıyla üretildi!`);
