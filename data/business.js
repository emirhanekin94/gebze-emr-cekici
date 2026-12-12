'use strict';
/**
 * ============================================================================
 * TEK MERKEZ (SINGLE SOURCE OF TRUTH) — XXX ÇEKİCİ (GEBZE)
 * ----------------------------------------------------------------------------
 * TASARIM TEMASI: Tema 4 — vip-luks (Mat Siyah #0A0A0D + Şampanya Altın #C9A227 + Sıcak Krem #F7F5F0)
 *
 * [YAYIN ÖNCESİ DOLDURULACAK ALANLAR — BRİFİNG LİSTESİ]
 * 1. SITE_URL                 -> Gerçek domain alındıktan sonra güncellenecek
 * 2. BUSINESS.name / legalName-> Gerçek marka adı & vergi levhası ticari unvanı
 * 3. BUSINESS.phoneDisplay    -> Gerçek telefon numarası (05XX XXX XX XX)
 * 4. BUSINESS.phoneTel        -> Gerçek +905XXXXXXXXX
 * 5. BUSINESS.whatsappNumber  -> Gerçek 905XXXXXXXXX
 * 6. BUSINESS.email           -> Gerçek kurumsal e-posta (info@...)
 * 7. BUSINESS.address.street  -> Gerçek açık fiziksel adres (otopark/garaj/ofis)
 * 8. BUSINESS.maps            -> Gerçek GBP harita paylaşım linki & embed URL
 * 9. BUSINESS.analytics       -> GA4, Google Ads AW-ID, Dönüşüm Etiketleri, Search Console
 * 10. BUSINESS.adsGuardSiteId -> Getpin Ads Guard v3.0 kesin SITE_ID
 * ============================================================================
 */

const SITE_URL = 'https://cayirovaotocekici.com';

const BUSINESS = {
  name: 'Çayırova Oto Çekici',
  shortName: 'Çayırova Çekici',
  legalName: 'Çayırova Oto Çekici ve Yol Yardım Hizmetleri',
  navSub: '7/24 Çayırova & Gebze Nöbetçi Filosu',
  slogan: 'Çayırova, Gebze, TEM, E-5, GOSB ve Çevresinde 7/24 En Yakın Oto Çekici ve Profesyonel Oto Kurtarma',
  themeId: 'cloud-indigo',

  phoneDisplay: '0542 124 54 48',
  phoneTel: '+905421245448',
  whatsappNumber: '905421245448',
  email: '',

  hours: '7 Gün 24 Saat Kesintisiz',
  etaMinutes: 'Maks. 12 Dk',
  foundedYears: '12+',
  rating: {
    value: '5.0',
    count: '380+'
  },

  address: {
    street: 'Sultan Orhan, 1110/1. Sk. 5-3',
    locality: 'Gebze',
    region: 'Kocaeli',
    postalCode: '41400',
    country: 'TR'
  },

  geo: {
    lat: '40.8002',
    lng: '29.4335'
  },

  maps: {
    shareUrl: 'https://maps.google.com/?q=Sultan%20Orhan%2C%201110%2F1.%20Sk.%205-3%2C%2041400%20Gebze%2FKocaeli',
    embedUrl:
      'https://maps.google.com/maps?q=Sultan%20Orhan%2C%201110%2F1.%20Sk.%205-3%2C%2041400%20Gebze%2FKocaeli&t=&z=15&ie=UTF8&iwloc=&output=embed'
  },

  // Getpin Ads Guard v3.0 merkezi koruma kimliği
  adsGuardSiteId: 'gebze-emr',

  /**
   * GOOGLE ANALYTICS (GA4), GOOGLE ADS & SEARCH CONSOLE ALTYAPISI
   * Hesaplar açıldığında sadece aşağıdaki değerler doldurulup generator çalıştırılır.
   */
  analytics: {
    gtmId: 'GTM-TTVLQCD9',                              // Google Tag Manager (Analitik)
    adsGtmId: 'GTM-TB4ZH234',                           // Google Tag Manager (Google Ads)
    ga4Id: 'G-SDZ686X8MV',                              // GA4 Ölçüm Kimliği
    adsId: 'AW-18621052207',                            // Google Ads Etiketi (CID: 970-077-7682)
    adsCallConversion: 'AW-18621052207/JrYZCMPNsccdEK_qmq9F',     // Birincil: Telefon Araması - Site
    adsWhatsappConversion: 'AW-18621052207/fun2CMbNsccdEK_qmq9F', // İkincil: WhatsApp Tıklaması - Site
    searchConsoleVerification: ''                       // HTML dosyası ile doğrulandı: google0e49265a46f5e458.html
  },

  heroImage: {
    base: 'hero-vip-cekici',
    w: 800,
    h: 600,
    alt: 'Çayırova Oto Çekici hidrolik kayar kasa platform üzerinde hasarsız araç taşıma operasyonu'
  }
};

/**
 * Diskteki WebP görsellerinin doğal piksel boyutları (CLS = 0.00 garantisi)
 */
const IMAGE_META = {
  'hero-vip-cekici':       { w: 800, h: 600 },
  'svc-kayar-kasa':        { w: 720, h: 960 },
  'svc-oto-kurtarma':      { w: 720, h: 960 },
  'svc-ahtapot-aparatli':  { w: 640, h: 853 },
  'svc-ahtapot-vinc':      { w: 640, h: 480 },
  'svc-kapali-otopark':    { w: 800, h: 600 },
  'svc-aku-takviye':       { w: 800, h: 741 },
  'svc-lastik-yardim':     { w: 800, h: 600 },
  'svc-sarampol-kurtarma': { w: 800, h: 600 },
  'svc-motosiklet-clean':  { w: 800, h: 600 },
  'svc-ahtapot-clean':     { w: 800, h: 600 },
  'svc-motosiklet-cekici': { w: 800, h: 1067 },
  'svc-ticari-cekici':     { w: 720, h: 960 },
  'svc-ticari-panelvan':   { w: 800, h: 600 },
  'svc-kamyonet-tasima':   { w: 800, h: 600 },
  'svc-sehirlerarasi':     { w: 800, h: 1067 },
  'gal-gunbatimi':         { w: 640, h: 360 },
  'gal-otoyol':            { w: 640, h: 360 },
  'gal-suv':               { w: 640, h: 360 },
  'gal-sedan':             { w: 640, h: 360 },
  'gal-cadde':             { w: 640, h: 360 },
  'gal-gece-nobet':        { w: 640, h: 853 },
  'gal-osb-ticari':        { w: 720, h: 960 },
  'gal-otoyol-premium':    { w: 720, h: 960 },
  'gal-kayar-platform':    { w: 720, h: 960 },
  'gal-suv-gece':          { w: 720, h: 960 },
  'gal-suv-kurtarma':      { w: 720, h: 960 },
  'blog-gebze-merkez':     { w: 640, h: 360 },
  'blog-istasyon':         { w: 640, h: 360 },
  'blog-otoyol-guvenlik':  { w: 720, h: 960 },
  'blog-otomatik-vites':   { w: 720, h: 960 },
  'blog-gebze-rehber':     { w: 720, h: 960 }
};

const GALLERY_ITEMS = [
  { img: 'gal-otoyol',          cap: 'TEM Gebze Gişeleri hattında hidrolik kayar kasa ile hızlı ve temassız araç yükleme' },
  { img: 'gal-gunbatimi',       cap: 'D-100 Gebze geçişinde akşam trafiğinde reflektörlü güvenli oto kurtarma operasyonu' },
  { img: 'gal-suv',             cap: 'Darıca ve Bayramoğlu hattında 4x4 SUV aracın sıfır eğimli platforma alınması' },
  { img: 'gal-sedan',           cap: 'Çayırova ve Şekerpınar caddelerinde otomatik vitesli sedan aracın hasarsız nakli' },
  { img: 'gal-cadde',           cap: 'Gebze Merkez ve Hacıhalil dar sokaklarında hassas manevralı çekici müdahalesi' },
  { img: 'svc-ticari-panelvan', cap: 'GOSB ve TOSB sanayi bölgesinde uzun şasi ticari panelvan filo çekici sevki' }
];

// Google İşletme Profili 5.0★ Müşteri Yorumları (Gebze ve çevresi yerel senaryolar)
const REVIEWS = [
  {
    name: 'Burak Ö.',
    region: 'TEM Gebze Gişeleri',
    date: '2 hafta önce',
    text: 'İstanbul yönünde gişelere 2 km kala şanzıman uyarısı verdi ve araç kilitlendi. Çayırova Oto Çekici ekibi 10 dakikada yanımdaydı. Tekerlek aparatlarıyla sürüklemeden yükleyip Gebze Sanayi’deki ustama bıraktılar.'
  },
  {
    name: 'Elif K.',
    region: 'GOSB / İhsan Dede Cd.',
    date: '1 ay önce',
    text: 'Akşam mesai çıkışında otoparkta aküm tamamen bitmişti. WhatsApp’tan konum paylaştım, 9 dakikada geldiler. Profesyonel booster cihazıyla aracı çalıştırıp alternatör voltajını kontrol ettiler.'
  },
  {
    name: 'Serkan Y.',
    region: 'Darıca / Bayramoğlu',
    date: '1 ay önce',
    text: 'Alçak şasili spor aracımın altını sürtmeden çekebilecek ekip arıyordum. Düşük açılı kayar kasa rampasıyla tek bir çizik dahi olmadan yüklediler. Telefonda anlaştığımız sabit fiyat geçerliydi.'
  },
  {
    name: 'Oğuzhan T.',
    region: 'Çayırova / Şekerpınar',
    date: '2 ay önce',
    text: 'Gece 03.15’te şirket panelvanımız yolda kaldı. İlk çalışta telefonu açtılar ve 12 dakikada uzun şasi çekici ulaştı. Gece farkı veya ekstra ücret çıkarmadan doğrudan servise teslim ettiler.'
  },
  {
    name: 'Merve A.',
    region: 'Osmangazi Köprüsü Yaklaşımı',
    date: '2 ay önce',
    text: 'Köprü çıkışında iki lastiğim birden yarıldı, panikle aradım. Güvenlik şeridini konilerle kapatıp aracımı hızlıca platforma aldılar ve 7/24 açık lastikçiye ulaştırdılar. Çok profesyonel ekip.'
  },
  {
    name: 'Tuncay D.',
    region: 'Gebze Merkez / Mutlukent',
    date: '3 ay önce',
    text: 'Site kapalı otoparkında elektronik el freni kilitlenen aracımızı alçak tavanlı kurtarıcı ve doli aparatlarıyla komşu araçlara değmeden çıkardılar. Gebze’de gözünüz kapalı arayabilirsiniz.'
  }
];

const HOME_FAQS = [
  {
    q: 'Gebze çekici ekibiniz en uzak noktaya kaç dakikada ulaşır?',
    a: 'Gebze Merkez, GOSB, TEM Gişeleri, D-100, Darıca, Çayırova, Beylikbağı ve Dilovası güzergâhlarında 7/24 hazır bekleyen nöbetçi filomuzla Gebze merkezden en uzak hizmet noktasına dahi maksimum 12 dakika içinde intikal ediyoruz.'
  },
  {
    q: 'Otomatik vitesli, alçak şasili veya şanzımanı kilitli araçlar hasarsız çekilir mi?',
    a: 'Evet. Düşük eğimli hidrolik kayar kasa platformlarımız, tekerlek altı taşıyıcı doli (Go-Jak) ve polietilen kaydırma aparatlarımız sayesinde vitesi P konumunda kilitli veya alçak tamponlu araçlar sürüklenmeden, 4 noktadan lastik sabitlemesiyle hasarsız taşınır.'
  },
  {
    q: 'Gebze oto çekici fiyatları nasıl belirlenir, sonradan ek ücret çıkar mı?',
    a: 'Ücret; aracın bulunduğu konum, teslim edilecek mesafe, araç tipi (binek, SUV, motosiklet, ticari) ve kapalı otopark/aparat gereksinimine göre telefonda netleştirilir. Onayladığınız sabit fiyat dışında gece farkı veya sürpriz masraf talep edilmez.'
  },
  {
    q: 'Gece yarısı, hafta sonu ve resmi tatillerde 7/24 hizmet veriyor musunuz?',
    a: 'Evet. Haftanın 7 günü 24 saat kesintisiz nöbetçi vardiya düzeniyle çalışıyoruz. Gece 02.00’de veya resmi tatil günlerinde doğrudan saha operatörümüze ulaşarak en yakın çekiciyi çağırabilirsiniz.'
  },
  {
    q: 'Aracım kapalı otoparkta kaldı, alçak tavanlı kurtarıcınız var mı?',
    a: 'Evet. AVM, rezidans ve site kapalı otoparklarının alçak tavan ve dar rampa ölçülerine uygun özel alçak kabinli kurtarıcılarımızla aracınızı bulunduğu kattan güvenle dışarı çıkarıyoruz.'
  },
  {
    q: 'Sadece çekici mi yoksa yerinde akü takviye ve lastik yol yardım da var mı?',
    a: 'Aracın servise çekilmesine gerek olmayan akü bitmesi veya lastik patlaması durumlarında mobil yol yardım ekibimiz 12V/24V akım korumalı booster cihazları ve hidrolik kriko donanımıyla bulunduğunuz yerde çözüm üretir.'
  }
];

module.exports = {
  SITE_URL,
  BUSINESS,
  IMAGE_META,
  GALLERY_ITEMS,
  REVIEWS,
  HOME_FAQS
};
