'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ — GEBZE VE ÇEVRESİ 35 STRATEJİK HİZMET BÖLGESİ
 * Gebze Merkez bazlı gerçekçi rota hesabı — en uzak noktaya bile maks. 12 Dk!
 * İlk 6 bölge (featured: true) ana sayfada vitrinde gösterilir, kalan 29 bölge
 * "Tüm Bölgeleri Göster" butonuyla anında açılır.
 * ============================================================================
 */

const REGIONS = [
  // ── İLK 6 STRATEJİK VİTRİN BÖLGESİ (FEATURED) ─────────────────────────────
  {
    slug: 'gebze',
    name: 'Gebze',
    shortDesc: 'Hükümet Caddesi, Yeni Bağdat Caddesi, Çarşı ve D-100 merkez bağlantılarında 7/24 nöbetçi kayar kasa çekici.',
    arteries: 'D-100 · Yeni Bağdat Cd. · Gebze Çarşı',
    eta: '5–8 Dk',
    featured: true
  },
  {
    slug: 'gosb',
    name: 'GOSB',
    shortDesc: 'İhsan Dede Caddesi, fabrika girişleri ve lojistik tır parkı çevresinde binek ve ticari filo oto kurtarma.',
    arteries: 'İhsan Dede Cd. · TEM Bağlantısı · GOSB',
    eta: '7–10 Dk',
    featured: true
  },
  {
    slug: 'tem-otoyolu',
    name: 'TEM Otoyolu',
    shortDesc: 'Anadolu Otoyolu (O-4) İstanbul–Ankara istikameti gişe ve emniyet şeridi 7/24 acil otoyol çekici.',
    arteries: 'TEM Otoyolu (O-4) · Gebze Gişeleri',
    eta: '8–11 Dk',
    featured: true
  },
  {
    slug: 'darica',
    name: 'Darıca',
    shortDesc: 'Darıca Sahil, İstasyon Caddesi, Nenehatun ve Osmangazi Mahallesi genelinde 7/24 hızlı oto çekici.',
    arteries: 'Darıca Sahil · İstasyon Cd. · Bağlarbaşı',
    eta: '8–11 Dk',
    featured: true
  },
  {
    slug: 'cayirova',
    name: 'Çayırova',
    shortDesc: 'Fatih Caddesi, Özgürlük, Yenimahalle ve Tuzla sınır hattında 7/24 kayar kasa ve aparatlı çekici.',
    arteries: 'Fatih Cd. · E-5 Bağlantısı · Çayırova',
    eta: '8–12 Dk',
    featured: true
  },
  {
    slug: 'beylikbagi',
    name: 'Beylikbağı',
    shortDesc: 'Ankara Caddesi, Yavuz Selim ve Ulus Mahallesi çevresinde gece gündüz en yakın oto kurtarma ekibi.',
    arteries: 'Ankara Cd. · Ulus · Yavuz Selim',
    eta: '7–10 Dk',
    featured: true
  },

  // ── DİĞER 29 BÖLGE (GEBZE ÇEKİCİ BÖLGELERİ + 5 YENİ YÜKSEK SEO SİNYALLİ BÖLGE) ─
  {
    slug: 'e5-gebze',
    name: 'E-5 Gebze',
    shortDesc: 'D-100 karayolu Gebze geçişi, yan yollar ve kavşak noktalarında kesintisiz 7/24 yol yardım ve çekici.',
    arteries: 'D-100 Karayolu · Yan Yol · Kavşaklar',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'osmangazi-koprusu',
    name: 'Osmangazi Köprüsü',
    shortDesc: 'Köprü yaklaşım viyadükleri, Muallimköy gişeleri ve O-5 bağlantı yolunda 7/24 acil çekici.',
    arteries: 'O-5 Otoyolu · Köprü Gişeleri',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'kuzey-marmara',
    name: 'Kuzey Marmara Otoyolu',
    shortDesc: 'O-7 Kuzey Marmara Otoyolu Gebze–Sevindikli–Şekerpınar kavşaklarında 7/24 otoyol kurtarıcı.',
    arteries: 'O-7 Otoyolu · KMO Bağlantı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'dilovasi',
    name: 'Dilovası',
    shortDesc: 'Dilovası rampası, İMES OSB, Makine OSB ve liman bağlantılarında binek & ticari oto kurtarma.',
    arteries: 'Dilovası Rampası · İMES · D-100',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'sekerpinar',
    name: 'Şekerpınar',
    shortDesc: 'Şekerpınar Gişeleri, lojistik merkezler ve TOSB geçiş hattında 7/24 hızlı oto çekici.',
    arteries: 'Şekerpınar Gişeleri · Muhsin Yazıcıoğlu',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'tosb',
    name: 'TOSB',
    shortDesc: 'TAYSAD Organize Sanayi Bölgesi fabrika ve tedarikçi sahalarında 7/24 profesyonel çekici.',
    arteries: 'TAYSAD · TOSB 1. & 2. Cadde',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'guzeller-osb',
    name: 'Güzeller OSB',
    shortDesc: 'Güzeller Organize Sanayi Bölgesi ve İnönü Mahallesi sanayi bağlantısında acil oto kurtarma.',
    arteries: 'Güzeller OSB · İnönü Cd.',
    eta: '8–11 Dk',
    featured: false
  },
  {
    slug: 'bilisim-vadisi',
    name: 'Bilişim Vadisi',
    shortDesc: 'Muallimköy Bilişim Vadisi kampüsü ve teknoloji merkezi otoparklarında hasarsız araç nakli.',
    arteries: 'Muallimköy · Bilişim Vadisi',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'eskihisar',
    name: 'Eskihisar',
    shortDesc: 'Eskihisar Feribot İskelesi, kale yolu ve sahil güzergâhında 7/24 acil çekici ve akü takviye.',
    arteries: 'Feribot Yolu · Eskihisar Sahil',
    eta: '8–11 Dk',
    featured: false
  },
  {
    slug: 'bayramoglu',
    name: 'Bayramoğlu',
    shortDesc: 'Bayramoğlu Yarımadası, Fatih Sultan Mehmet Caddesi ve site otoparklarında kapalı otopark çekici.',
    arteries: 'Bayramoğlu · FSM Caddesi',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'mutlukent',
    name: 'Mutlukent',
    shortDesc: 'Mutlukent Bulvarı, Yenikent ve site blokları çevresinde 7/24 yerinde akü takviye ve oto çekici.',
    arteries: 'Mutlukent Blv. · Yenikent',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'tatlikuyu',
    name: 'Tatlıkuyu',
    shortDesc: 'Tatlıkuyu Vadisi, D-100 yan yolu ve Ahmet Pembegüllü Bulvarı üzerinde en yakın çekici.',
    arteries: 'Tatlıkuyu · Güney Yan Yol',
    eta: '5–8 Dk',
    featured: false
  },
  {
    slug: 'istasyon',
    name: 'İstasyon',
    shortDesc: 'Marmaray Gebze İstasyonu, Şehit Abdullah Horoz Caddesi ve çevresinde 7/24 hızlı kurtarıcı.',
    arteries: 'İstasyon Cd. · Marmaray Çevresi',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'arapcesme',
    name: 'Arapçeşme',
    shortDesc: 'Kavaklı Caddesi, Şehit Oktay Kaya ve Arapçeşme merkez sokaklarında dar alan aparatlı çekici.',
    arteries: 'Kavaklı Cd. · Arapçeşme',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'kirazpinar',
    name: 'Kirazpınar',
    shortDesc: 'Emlak Konutları, TOKİ yerleşkesi ve TEM kuzey bağlantı yollarında 7/24 oto kurtarma.',
    arteries: 'Kirazpınar · Yeni Bağlantı',
    eta: '8–11 Dk',
    featured: false
  },
  {
    slug: 'baris-mahallesi',
    name: 'Barış Mahallesi',
    shortDesc: 'Koşuyolu Caddesi, TÜBİTAK yönü ve Barış Mahallesi genelinde 7/24 kesintisiz çekici.',
    arteries: 'Koşuyolu Cd. · Barış Mah.',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'mevlana-mahallesi',
    name: 'Mevlana',
    shortDesc: 'Issıkgöl Caddesi, Soma Maden Şehitleri Bulvarı ve çevresinde hızlı oto çekici ve yol yardım.',
    arteries: 'Issıkgöl Cd. · Mevlana',
    eta: '7–10 Dk',
    featured: false
  },
  {
    slug: 'adem-yavuz',
    name: 'Adem Yavuz',
    shortDesc: 'Yeni Bağdat Caddesi üst hattı ve Adem Yavuz Mahallesi’nde 7/24 nöbetçi kurtarıcı.',
    arteries: 'Adem Yavuz · Cumhuriyet',
    eta: '7–10 Dk',
    featured: false
  },
  {
    slug: 'mustafapasa',
    name: 'Mustafapaşa',
    shortDesc: 'Şehit Yılmaz Argon Caddesi ve Mustafapaşa merkezde 7/24 kayar kasa ve aparatlı çekici.',
    arteries: 'Şehit Yılmaz Argon Cd.',
    eta: '5–8 Dk',
    featured: false
  },
  {
    slug: 'mimarsinan',
    name: 'Mimar Sinan',
    shortDesc: 'Piri Reis ve Mimar Sinan Mahallesi ticari geçiş hattında 7/24 oto kurtarma ve akü desteği.',
    arteries: 'Mimar Sinan · Piri Reis',
    eta: '7–10 Dk',
    featured: false
  },
  {
    slug: 'pelitli',
    name: 'Pelitli',
    shortDesc: 'Pelitli sanayi yolları, depo sahaları ve Kuzey Marmara bağlantısında 7/24 çekici.',
    arteries: 'Pelitli Yolu · Lojistik Hat',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'balcik',
    name: 'Balçık',
    shortDesc: 'Balçık Organize ve Organize Sanayi geçiş güzergâhında binek & panelvan oto kurtarma.',
    arteries: 'Balçık Cd. · Sanayi Hattı',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'tuzla-sifa',
    name: 'Tuzla Şifa',
    shortDesc: 'Gebze–Tuzla sınırı, Şifa Mahallesi ve E-5 geçişinde 7/24 en yakın kayar kasa çekici.',
    arteries: 'Şifa Mah. · E-5 Sınır Hattı',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'hereke',
    name: 'Hereke',
    shortDesc: 'D-100 Hereke geçişi, TEM Hereke gişeleri ve sahil hattında 7/24 otoyol oto kurtarma.',
    arteries: 'TEM Hereke · D-100 Doğu',
    eta: '10–12 Dk',
    featured: false
  },

  // ── +5 YENİ YÜKSEK SEO SİNYALLİ GEBZE BÖLGESİ ──────────────────────────────
  {
    slug: 'hacihalil',
    name: 'Hacıhalil',
    shortDesc: 'Gebze Çarşı, Adliye ve Hacıhalil Mahallesi yoğun caddelerinde dakikalar içinde aparatlı çekici.',
    arteries: 'Hacıhalil · İsmetpaşa Cd.',
    eta: '5–7 Dk',
    featured: false
  },
  {
    slug: 'osman-yilmaz',
    name: 'Osman Yılmaz',
    shortDesc: 'İstanbul Caddesi, hastane çevresi ve Osman Yılmaz Mahallesi’nde 7/24 hızlı oto kurtarma.',
    arteries: 'İstanbul Cd. · Osman Yılmaz',
    eta: '5–8 Dk',
    featured: false
  },
  {
    slug: 'gebze-sanayi-sitesi',
    name: 'Gebze Sanayi',
    shortDesc: 'Gebze Küçük Sanayi Sitesi ve yetkili servisler arası hasarsız araç transferi ve çekici.',
    arteries: 'Gebze Sanayi · Servis Hattı',
    eta: '6–9 Dk',
    featured: false
  },
  {
    slug: 'tuzla-osb',
    name: 'Tuzla OSB',
    shortDesc: 'Gebze–Tuzla Organize Sanayi ve Aydınlı geçiş güzergâhında 7/24 filo ve binek çekici.',
    arteries: 'Tuzla OSB · Şekerpınar Sınırı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'tavsanli',
    name: 'Tavşanlı',
    shortDesc: 'Tavşanlı köy yolu, Kömürcüler OSB ve TEM doğu bağlantı aksında 7/24 acil kurtarıcı.',
    arteries: 'Tavşanlı · Kömürcüler OSB',
    eta: '10–12 Dk',
    featured: false
  },

  // ── +11 KUZEY MARMARA & ÇEVRE BAĞLANTI BÖLGESİ ───────────────────────────
  {
    slug: 'sevindikli',
    name: 'Sevindikli',
    shortDesc: 'Kuzey Marmara Otoyolu Sevindikli Kavşağı, gişe çıkışı ve köy bağlantı yollarında 7/24 oto çekici.',
    arteries: 'O-7 Sevindikli Kavşağı · KMO Gişeleri',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'mollafenari',
    name: 'Mollafenari',
    shortDesc: 'Mollafenari Orman Yolu, Kuzey Marmara bağlantısı ve mesire güzergâhında 7/24 acil oto kurtarma.',
    arteries: 'Mollafenari Yolu · KMO Bağlantısı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'koseler',
    name: 'Köseler',
    shortDesc: 'Köseler Mahallesi, İMES arka çıkışı ve Kuzey Marmara otoyol aksında hızlı ticari ve binek çekici.',
    arteries: 'Köseler · İMES & KMO Kavşağı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'cerkesli',
    name: 'Çerkeşli',
    shortDesc: 'Çerkeşli, İMES OSB ve Dilovası kuzey sanayi bağlantı yollarında 7/24 kayar kasa çekici.',
    arteries: 'Çerkeşli · İMES OSB · Bağlantı Yolu',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'cumakoy',
    name: 'Cumaköy',
    shortDesc: 'Cumaköy, Mollafenari hattı ve Kuzey Marmara kuzey geçiş güzergâhında 7/24 yol yardım ve çekici.',
    arteries: 'Cumaköy · Kuzey Geçiş Hattı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'kadilli',
    name: 'Kadıllı',
    shortDesc: 'Kadıllı, Ovacık sınırı ve Gebze–Şile arka bağlantı yollarında 7/24 nöbetçi kurtarıcı.',
    arteries: 'Kadıllı · Gebze–Şile Bağlantısı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'mudarli',
    name: 'Mudarlı',
    shortDesc: 'Mudarlı, Denizli ve Gebze kuzey kırsal yollarında arazi, SUV ve binek araçlar için 7/24 çekici.',
    arteries: 'Mudarlı · Denizli Köy Yolu',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'ovacik',
    name: 'Ovacık',
    shortDesc: 'Gebze Ovacık Mahallesi ve Kuzey Marmara paralel bağlantı aksında 7/24 kesintisiz oto kurtarma.',
    arteries: 'Ovacık · KMO Kuzey Paraleli',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'demirciler',
    name: 'Demirciler',
    shortDesc: 'Demirciler, Makine İhtisas OSB çevresi ve Dilovası kuzey yollarında 7/24 çekici ve filo desteği.',
    arteries: 'Demirciler · Makine OSB Hattı',
    eta: '10–12 Dk',
    featured: false
  },
  {
    slug: 'kmo-sekerpinar',
    name: 'KMO Şekerpınar',
    shortDesc: 'Kuzey Marmara Otoyolu Şekerpınar–Çayırova gişeleri ve viyadüklerinde 7/24 otoyol çekici.',
    arteries: 'O-7 Şekerpınar Gişeleri · KMO',
    eta: '9–12 Dk',
    featured: false
  },
  {
    slug: 'kmo-liman',
    name: 'KMO Dilovası',
    shortDesc: 'Kuzey Marmara Otoyolu Dilovası–Liman bağlantısı ve O-5 kesişiminde 7/24 acil otoyol kurtarma.',
    arteries: 'O-7 Dilovası Kavşağı · O-5 Kesişimi',
    eta: '10–12 Dk',
    featured: false
  }
];

module.exports = { REGIONS };
