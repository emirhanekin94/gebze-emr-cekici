'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ (GEBZE) — ANA SAYFA ÜRETİCİ (STUDIO EDITORIAL v3)
 * 100% Özgün Mimari: 50/50 Split Studio Hero + Stat Rail + 2-Col Horizontal Services
 * + Connected Timeline + Compact Directory Tiles + Split Sticky Why Us + Bento Mosaic
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const { SITE_URL, BUSINESS, GALLERY_ITEMS, REVIEWS, HOME_FAQS } = require('../data/business');
const { REGIONS } = require('../data/regions');
const { SERVICES } = require('../data/services');
const { BLOG_POSTS } = require('../data/blog');
const {
  ICONS,
  esc,
  pictureTag,
  renderHead,
  renderHeaderNav,
  renderFooter,
  renderStickyActions,
  renderScripts
} = require('./partials');

const ROOT = path.resolve(__dirname, '..');

function buildHomeJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['AutoRepair', 'EmergencyService', 'TowingService'],
      name: BUSINESS.name,
      legalName: BUSINESS.legalName,
      url: SITE_URL + '/',
      telephone: BUSINESS.phoneTel,
      email: BUSINESS.email,
      image: SITE_URL + '/images/' + BUSINESS.heroImage.base + '.webp',
      openingHours: 'Mo-Su 00:00-23:59',
      areaServed: REGIONS.slice(0, 12).map(r => ({ '@type': 'Place', name: r.name })),
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.locality,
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
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL + '/' }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];
}

function buildHomepage() {
  const head = renderHead({
    title: 'Gebze Çekici | 7/24 En Yakın Oto Çekici & Oto Kurtarma — XXX Çekici',
    description: 'Gebze çekici, Gebze oto çekici, Gebze oto kurtarma ve 7/24 yol yardım. TEM Gebze, D-100, GOSB, Darıca, Çayırova ve Dilovası’nda kayar kasa hasarsız taşıma.',
    canonicalPath: '/',
    preloadHero: BUSINESS.heroImage.base,
    jsonLd: buildHomeJsonLd()
  });

  const servicesHtml = SERVICES.map(s => `
        <article class="svc-row-card">
          <div class="svc-thumb">
            ${pictureTag(s.img, `${s.name} — Gebze ${BUSINESS.name}`)}
            <span class="svc-badge">${esc(s.tag)}</span>
          </div>
          <div class="svc-content">
            <h3 class="svc-title">${esc(s.name)}</h3>
            <p class="svc-desc">${esc(s.cardDesc)}</p>
            <ul class="svc-points">
              ${s.bullets.slice(0, 2).map(b => `<li>${ICONS.check}<span>${esc(b)}</span></li>`).join('')}
            </ul>
            <a href="#iletisim" class="svc-action">
              <span>7/24 Destek Al</span>
              ${ICONS.arrowRight}
            </a>
          </div>
        </article>`).join('');

  const stepsData = [
    { num: '01', title: 'Konum & Sabit Fiyat', desc: 'Gebze çekici hattımızı arayın veya WhatsApp’tan konum gönderin; yola çıkmadan net sabit fiyatı anında öğrenin.' },
    { num: '02', title: 'En Yakın Çekici Sevki', desc: 'Gebze Merkez, GOSB, TEM, Darıca ve Çayırova nöbetçi noktalarımızdan size en yakın oto kurtarma aracımız harekete geçer.' },
    { num: '03', title: 'Sıfır Hasarlı Yükleme', desc: 'Düşük eğimli hidrolik kayar kasa ve tekerlek aparatlarıyla tampona temas etmeden 4 noktadan güvenli sabitleme yapılır.' },
    { num: '04', title: 'Güvenli Teslimat', desc: 'Aracınız Gebze Oto Sanayi, yetkili servis veya belirttiğiniz adrese özenle indirilerek teslim edilir.' }
  ];

  const stepsHtml = stepsData.map(st => `
        <div class="tl-item">
          <span class="tl-num">${esc(st.num)}</span>
          <h3 class="tl-title">${esc(st.title)}</h3>
          <p class="tl-desc">${esc(st.desc)}</p>
        </div>`).join('');

  const regionsHtml = REGIONS.map((r, idx) => {
    const isExtra = idx >= 6;
    return `
        <a href="#iletisim" class="region-tile${isExtra ? ' is-hidden' : ''}"${isExtra ? ' data-extra-region="true"' : ''}>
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

  const whyItems = [
    { num: '01.', icon: ICONS.clock, title: 'En Yakın Gebze Çekici Ağı', desc: 'Gebze Merkez, TEM Gişeleri, D-100, GOSB, Darıca, Çayırova ve Dilovası nöbetçi noktalarımızla uzun süre beklemezsiniz.' },
    { num: '02.', icon: ICONS.truck, title: 'Düşük Eğimli Kayar Kasa Filo', desc: 'Alçak tamponlu, lüks, spor ve elektrikli araçlar için geliştirilmiş hidrolik kayar kasa rampalarla alt takım teması sıfırlanır.' },
    { num: '03.', icon: ICONS.shield, title: 'Telefonda Net Sabit Fiyat', desc: 'Yola çıkmadan önce güzergâh ve araç tipine göre tek net fiyat verilir; yükleme sonrası gece farkı veya sürpriz ek ücret çıkmaz.' },
    { num: '04.', icon: ICONS.pin, title: 'Aparatlı & Kapalı Otopark Donanımı', desc: 'Vitesi P konumunda kilitli otomatik araçlar için tekerlek altı Go-Jak doli aparatları ve alçak tavanlı garaj kurtarıcıları.' },
    { num: '05.', icon: ICONS.phone, title: 'Aracısız Doğrudan 7/24 Ekip', desc: 'Çağrı merkezi bekletmesi olmadan gece 03.00’te dahi doğrudan Gebze saha operatörümüze ulaşırsınız.' },
    { num: '06.', icon: ICONS.check, title: 'Gebze & Otoyol Arter Hakimiyeti', desc: 'TEM Gebze Gişeleri, D-100, Kuzey Marmara, Osmangazi Köprüsü ve tüm OSB giriş prosedürlerine tam hakim deneyimli şoförler.' }
  ];

  const whyHtml = whyItems.map(w => `
        <div class="why-item">
          <div class="why-item-top">
            <span class="why-circle">${w.icon}</span>
            <span class="why-idx">${esc(w.num)}</span>
          </div>
          <h3 class="why-title">${esc(w.title)}</h3>
          <p class="why-desc">${esc(w.desc)}</p>
        </div>`).join('');

  const galleryHtml = GALLERY_ITEMS.map(g => `
        <button type="button" class="gal-tile" data-lightbox-src="images/${g.img}.webp" data-lightbox-cap="${esc(g.cap)}">
          ${pictureTag(g.img, g.cap)}
          <div class="gal-overlay">${esc(g.cap)}</div>
        </button>`).join('');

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

  const blogHtml = BLOG_POSTS.map(post => `
        <article class="blog-card">
          <div class="blog-media">
            ${pictureTag(post.img, post.title)}
          </div>
          <div class="blog-body">
            <div class="blog-meta">${esc(post.category)} &middot; ${esc(post.readTime)}</div>
            <h3 class="blog-title">${esc(post.title)}</h3>
            <p class="blog-excerpt">${esc(post.excerpt)}</p>
          </div>
        </article>`).join('');

  const faqsHtml = HOME_FAQS.map((f, idx) => `
        <div class="faq-item${idx === 0 ? ' is-open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${esc(f.q)}</span>
            ${ICONS.chevronDown}
          </button>
          <div class="faq-a">${esc(f.a)}</div>
        </div>`).join('');

  const html = `${head}
<body data-theme="cloud-indigo">
${renderHeaderNav(null)}

  <main id="main-content">
    <!-- 1. ASYMMETRIC 50/50 STUDIO HERO + STAT RAIL -->
    <section class="hero-studio" aria-label="Gebze 7/24 Oto Çekici">
      <div class="container hero-split">
        <div class="hero-left">
          <h1 class="hero-title">
            Gebze Çekici &amp; <em>7/24 Oto Kurtarma</em> Hizmetleri
          </h1>
          <p class="hero-lead">
            <strong>Gebze oto çekici</strong>, <strong>Gebze oto kurtarma</strong>, <strong>en yakın Gebze çekici</strong> ve <strong>7/24 Gebze yol yardım</strong> hattında aracısız, doğrudan nöbetçi filo. Gebze Merkez, TEM Gebze Gişeleri, D-100, GOSB, Darıca, Çayırova ve Dilovası’nda kayar kasa ve aparatlı hasarsız araç taşıma.
          </p>
          <div class="hero-desktop-actions">
            <a href="tel:${BUSINESS.phoneTel}" class="btn-hero-call" data-call-placement="hero_desktop_call">
              ${ICONS.phone}
              <span>${esc(BUSINESS.phoneDisplay)} — Hemen Ara</span>
            </a>
            <a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="btn-hero-wa btn-send-location" data-region="Gebze" rel="noopener noreferrer">
              ${ICONS.whatsapp}
              <span>WhatsApp Konum Gönder</span>
            </a>
          </div>
        </div>

        <div class="hero-right">
          <div class="hero-frame">
            ${pictureTag(BUSINESS.heroImage.base, BUSINESS.heroImage.alt, { eager: true })}
            <span class="hero-frame-tag"><span class="live-dot"></span> Gebze 7/24 Canlı Saha</span>
          </div>
        </div>
      </div>

      <div class="stat-rail" aria-label="Operasyon İstatistikleri">
        <div class="container stat-rail-grid">
          <div class="stat-cell">
            <span class="stat-val">7/24 Açık</span>
            <span class="stat-lbl">Kesintisiz Gebze Nöbetçi Filo</span>
          </div>
          <div class="stat-cell">
            <span class="stat-val">${REGIONS.length} Bölge</span>
            <span class="stat-lbl">Gebze, TEM, D-100 &amp; OSB Ağı</span>
          </div>
          <div class="stat-cell">
            <span class="stat-val">Kayar Kasa</span>
            <span class="stat-lbl">Aparatlı &amp; Sıfır Hasar Taşıma</span>
          </div>
          <div class="stat-cell">
            <span class="stat-val">${esc(BUSINESS.rating.value)} ★</span>
            <span class="stat-lbl">${esc(BUSINESS.rating.count)} Müşteri Yorumu</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. HİZMETLERİMİZ (2-COL HORIZONTAL EDITORIAL CARDS) -->
    <section id="hizmetler" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Uzman Çekici &amp; Yol Yardım Filosu</span>
          <h2 class="sec-title">Gebze Oto Çekici ve Profesyonel Kurtarma Hizmetlerimiz</h2>
          <p class="sec-desc">
            Alçak şasili ve lüks otomobillerden kilitli şanzımanlı araçlara, kapalı otopark tahliyesinden OSB ticari filolarına kadar her senaryo için özel donanımlı 7/24 müdahale.
          </p>
        </div>
        <div class="services-list">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- 3. NASIL ÇALIŞIYORUZ? (CONNECTED TIMELINE RAIL) -->
    <section class="sec-pearl cv-auto" aria-label="Nasıl Çalışıyoruz">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">4 Adımda Hızlı Çözüm</span>
          <h2 class="sec-title">Aradığınız Andan Güvenli Teslimata Kadar</h2>
          <p class="sec-desc">
            Yolda kaldığınız stresli anlarda zaman kaybettirmeden, şeffaf fiyat ve kontrollü ekipman süreciyle yanınızdayız.
          </p>
        </div>
        <div class="timeline-grid">
          ${stepsHtml}
        </div>
      </div>
    </section>

    <!-- 4. HİZMET BÖLGELERİMİZ (COMPACT DIRECTORY TILES — 6 VISIBLE + TOGGLE 35) -->
    <section id="bolgeler" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Gebze &amp; Çevresi ${REGIONS.length} Nöbetçi Nokta</span>
          <h2 class="sec-title">En Yakın Gebze Çekici Hizmet Bölgelerimiz</h2>
          <p class="sec-desc">
            Gebze Merkez başta olmak üzere TEM Otoyolu, D-100, Kuzey Marmara, Osmangazi Köprüsü, GOSB, TOSB, Darıca, Çayırova ve Dilovası genelinde 7/24 en yakın Gebze oto çekici ve kurtarma ağı.
          </p>
        </div>
        <div class="regions-directory">
          ${regionsHtml}
        </div>
        <div class="regions-actions">
          <button
            type="button"
            id="toggle-regions-btn"
            class="btn-dark"
            data-expanded="false"
            data-label-more="Tüm Bölgeleri Göster (${REGIONS.length} Bölge)"
          >
            Tüm Bölgeleri Göster (${REGIONS.length} Bölge)
          </button>
          <a href="#iletisim" class="btn-line">
            <span>Konumuna En Yakın Ekibi Sor</span>
            ${ICONS.arrowRight}
          </a>
        </div>
      </div>
    </section>

    <!-- 5. NEDEN BİZ? (SPLIT STICKY INTRO + 2x3 MINIMALIST GRID) -->
    <section id="neden-biz" class="sec-pearl cv-auto">
      <div class="container why-split">
        <div class="why-sticky">
          <div class="sec-head">
            <span class="sec-kicker">Kurumsal Saha Standartlarımız</span>
            <h2 class="sec-title">Neden ${esc(BUSINESS.name)} Tercih Ediliyor?</h2>
            <p class="sec-desc">
              Dakik varış, şeffaf ücretlendirme ve sıfır temaslı yükleme disipliniyle Gebze genelinde 7/24 profesyonel yol yardım sunuyoruz.
            </p>
          </div>
          <a href="tel:${BUSINESS.phoneTel}" class="btn-dark" data-call-placement="why_us_call">
            ${ICONS.phone}
            <span>${esc(BUSINESS.phoneDisplay)}</span>
          </a>
        </div>
        <div class="why-grid">
          ${whyHtml}
        </div>
      </div>
    </section>

    <!-- 6. GERÇEK SAHA OPERASYONLARI (ASYMMETRIC BENTO MOSAIC + LIGHTBOX) -->
    <section id="galeri" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Gerçek Saha Operasyonları</span>
          <h2 class="sec-title">Gebze, Otoyol ve OSB Kurtarma Karelerimiz</h2>
          <p class="sec-desc">
            Gece ve gündüz vardiyalarında binek, SUV, lüks ve ticari araçlar için gerçekleştirdiğimiz gerçek çekici operasyonlarından kareler.
          </p>
        </div>
        <div class="gallery-mosaic">
          ${galleryHtml}
        </div>
      </div>
    </section>

    <!-- 7. MÜŞTERİ YORUMLARI -->
    <section class="sec-pearl cv-auto" aria-label="Müşteri Yorumları">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Google İşletme Profili Değerlendirmeleri</span>
          <h2 class="sec-title">Gebze Sürücülerinin Gerçek Deneyimleri</h2>
        </div>
        <div class="rating-bar">
          <span class="stars-row" aria-hidden="true">${fiveStars}</span>
          <span>${esc(BUSINESS.rating.value)} / 5.0 Google Puanı &middot; ${esc(BUSINESS.rating.count)} Doğrulanmış Müşteri</span>
        </div>
        <div class="reviews-grid">
          ${reviewsHtml}
        </div>
      </div>
    </section>

    <!-- 8. GEBZE SEO OTORİTE BLOĞU & SÜRÜCÜ REHBERİ -->
    <section id="rehber" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Gebze Yol Yardım &amp; Sürücü Rehberi</span>
          <h2 class="sec-title">Gebze En Yakın Çekici, Otoyol Güvenliği ve Teknik Kılavuz</h2>
        </div>

        <div class="seo-editorial">
          <h3>Gebze Oto Çekici ve 7/24 Oto Kurtarma Ağımız Hakkında</h3>
          <p>
            Kocaeli’nin en yoğun sanayi ve ulaşım koridoru olan <strong>Gebze</strong>; <strong>TEM Otoyolu (O-4)</strong>, <strong>D-100 (E-5) Karayolu</strong>, <strong>Kuzey Marmara Otoyolu</strong> ve <strong>Osmangazi Köprüsü</strong> kesişiminde her gün yüz binlerce aracın geçtiği kritik bir merkezdir. <strong>${esc(BUSINESS.name)}</strong> olarak <strong>Gebze oto çekici</strong>, <strong>Gebze oto kurtarma</strong> ve <strong>7/24 yol yardım</strong> ihtiyaçlarında yalnızca tek noktadan değil; Gebze Merkez, Hacıhalil, Tatlıkuyu, Mutlukent, Beylikbağı, GOSB, TOSB, Darıca, Çayırova, Şekerpınar ve Dilovası hattındaki aktif nöbetçi araçlarımızla en uzak noktaya dahi maksimum 12 dakikada müdahale ediyoruz.
          </p>
          <p>
            Otomatik şanzımanı P konumunda kilitlenen araçlar, elektrikli otomobiller, alçak şasili spor modeller, kapalı otoparkta mahsur kalan araçlar ve OSB sahalarındaki uzun şasi panelvanlar için standart çekiciler yerine düşük açılı hidrolik kayar kasa, tekerlek altı Go-Jak doli aparatları ve alçak kabinli özel kurtarıcılar sevk ediyoruz. Aracın çekilmesine gerek kalmayan durumlarda ise 12V/24V korumalı <strong>Gebze akü takviye</strong> ve <strong>mobil lastik yol yardım</strong> ekibimiz doğrudan bulunduğunuz noktada çözüm sunar.
          </p>
        </div>

        <div class="blog-grid">
          ${blogHtml}
        </div>
      </div>
    </section>

    <!-- 9. SIKÇA SORULAN SORULAR -->
    <section id="sss" class="sec-pearl cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">Sıkça Sorulan Sorular</span>
          <h2 class="sec-title">Gebze Çekici Hizmeti Hakkında Merak Edilenler</h2>
        </div>
        <div class="faq-list">
          ${faqsHtml}
        </div>
      </div>
    </section>

    <!-- 10. İLETİŞİM & KONUM -->
    <section id="iletisim" class="sec-white cv-auto">
      <div class="container">
        <div class="sec-head">
          <span class="sec-kicker">7/24 Kesintisiz İletişim</span>
          <h2 class="sec-title">Gebze Nöbetçi Çekici Hattı &amp; Merkez Konumu</h2>
          <p class="sec-desc">
            Günün her saatinde doğrudan saha operatörümüzü arayabilir veya WhatsApp üzerinden konum göndererek 7/24 Gebze oto çekici ve yol yardım desteği alabilirsiniz.
          </p>
        </div>
        <div class="contact-grid">
          <div class="contact-panel">
            <div class="contact-row">
              <span class="contact-ico">${ICONS.phone}</span>
              <div>
                <div class="contact-lbl">7/24 Acil Çekici Hattı</div>
                <a href="tel:${BUSINESS.phoneTel}" class="contact-val" data-call-placement="contact_card_call">${esc(BUSINESS.phoneDisplay)}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.whatsapp}</span>
              <div>
                <div class="contact-lbl">WhatsApp Konum &amp; Destek Hattı</div>
                <a href="https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}" class="contact-val btn-send-location" data-region="Gebze" rel="noopener noreferrer">Anında Konum Paylaş</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.pin}</span>
              <div>
                <div class="contact-lbl">Merkez İntikal Adresi</div>
                <div class="contact-val">${esc(BUSINESS.address.street)}, ${esc(BUSINESS.address.locality)} / ${esc(BUSINESS.address.region)}</div>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.mail}</span>
              <div>
                <div class="contact-lbl">Kurumsal E-Posta</div>
                <a href="mailto:${BUSINESS.email}" class="contact-val">${esc(BUSINESS.email)}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.clock}</span>
              <div>
                <div class="contact-lbl">Çalışma Saatleri</div>
                <div class="contact-val">${esc(BUSINESS.hours)}</div>
              </div>
            </div>
          </div>

          <div class="map-facade">
            <span class="why-circle">${ICONS.pin}</span>
            <h3>Gebze Merkez Nöbetçi İntikal Haritası</h3>
            <p>Hızlı sayfa açılışı için harita tek tıkla yüklenir.</p>
            <button type="button" class="btn-map" data-map-embed="${esc(BUSINESS.maps.embedUrl)}">
              ${ICONS.pin}
              <span>Google Haritasını Yükle</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- LIGHTBOX MODAL -->
  <div id="gallery-lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Saha Operasyonu Görseli">
    <div class="lightbox-inner">
      <button type="button" id="lb-close" class="lightbox-close" aria-label="Kapat">${ICONS.close}</button>
      <img id="lb-img" src="" alt="">
      <div id="lb-cap" class="lightbox-caption"></div>
    </div>
  </div>

${renderFooter()}
${renderStickyActions('Gebze')}
${renderScripts('Gebze')}
`;

  fs.writeFileSync(path.join(ROOT, 'index.html'), html, 'utf8');
  console.log('✅ index.html (v3 Studio Editorial) üretildi (' + Buffer.byteLength(html, 'utf8') + ' bayt)');
}

buildHomepage();
