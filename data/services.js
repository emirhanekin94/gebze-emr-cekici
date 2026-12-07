'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ — 9 PROFESYONEL HİZMET (GEBZE & ÇEVRESİ)
 * Not: Taşıma sigortası / kasko ibaresi brifing gereği kullanılmaz.
 * ============================================================================
 */

const SERVICES = [
  {
    slug: 'kayar-kasa-oto-cekici',
    name: 'Kayar Kasa Oto Çekici',
    shortName: 'Kayar Kasa Çekici',
    tag: 'Sıfır Eğim Platform',
    img: 'hero-vip-cekici',
    cardDesc: 'Alçak şasili lüks, spor, elektrikli ve binek otomobiller için tampon ve alt takım temassız hidrolik kayar kasa çekici.',
    bullets: [
      'Düşük açılı hidrolik platform ile sürtmesiz yükleme',
      '4 noktadan lastik üzeri sertifikalı spanzet sabitleme',
      'Gebze, TEM, D-100 ve GOSB genelinde 7/24 nöbetçi ekip'
    ]
  },
  {
    slug: 'oto-kurtarma',
    name: 'Kazalı & Şarampol Oto Kurtarma',
    shortName: 'Oto Kurtarma',
    tag: '7/24 Acil Kurtarma',
    img: 'svc-sarampol-kurtarma',
    cardDesc: 'Trafik kazası, bariyer teması, şarampole çıkma veya yürür aksamı hasarlı araçlar için kontrollü kurtarma operasyonu.',
    bullets: [
      'Aksı kırık ve tekerleği kilitli araçlar için kızak desteği',
      'TEM, D-100 ve Dilovası rampasında reflektörlü güvenli saha',
      'Kaza sonrası yetkili veya özel servise doğrudan teslim'
    ]
  },
  {
    slug: 'aparatli-ahtapot-cekici',
    name: 'Aparatlı & Ahtapot Çekici',
    shortName: 'Aparatlı Çekici',
    tag: 'Kilitli Şanzıman',
    img: 'svc-ahtapot-clean',
    cardDesc: 'Otomatik şanzımanı P konumunda kilitli, elektronik el freni açılmayan veya direksiyonu kitli araçlar için sürüklemesiz tahliye.',
    bullets: [
      'Tekerlek altı rulmanlı Go-Jak doli ve kaydırma patenleri',
      'Otomatik vites ve elektrikli araçlarda sıfır şanzıman yükü',
      'Dar cadde ve sıkışık park ceplerinde hassas manevra'
    ]
  },
  {
    slug: 'kapali-otopark-cekici',
    name: 'Kapalı Otopark Çekici',
    shortName: 'Kapalı Otopark',
    tag: 'Alçak Tavan Filo',
    img: 'svc-kapali-otopark',
    cardDesc: 'AVM, rezidans ve site kapalı otoparklarının alçak tavan ve keskin rampa ölçülerine özel kompakt kurtarıcı desteği.',
    bullets: [
      '2.05m altı garajlara girebilen alçak kabinli özel araç',
      'Kolonlar arası dar manevrada tekerlek aparatı kullanımı',
      'Komşu araçlara temas etmeden güvenli kat çıkışı'
    ]
  },
  {
    slug: 'aku-takviye',
    name: '7/24 Yerinde Akü Takviye',
    shortName: 'Akü Takviye',
    tag: '12V / 24V Booster',
    img: 'svc-aku-takviye',
    cardDesc: 'Marş basmayan binek, SUV, start-stop ve ticari araçlar için akım korumalı dijital booster cihazıyla yerinde çalıştırma.',
    bullets: [
      'Beyin ve ECU korumalı profesyonel 12V/24V lityum booster',
      'Start-Stop (AGM/EFB) yeni nesil araçlara tam uyumluluk',
      'İşlem sonrası şarj dinamosu (alternatör) voltaj ölçümü'
    ]
  },
  {
    slug: 'lastik-yol-yardim',
    name: 'Mobil Lastik Yol Yardım',
    shortName: 'Lastik Yol Yardım',
    tag: 'Stepne & Nakil',
    img: 'svc-lastik-yardim',
    cardDesc: 'Otoyol veya gece karanlığında lastiği yarılan araçlarda hızlı stepne değişimi veya 7/24 açık lastikçiye güvenli nakil.',
    bullets: [
      'Hidrolik kriko ve jant korumalı tork anahtarı ile değişim',
      'Stepnesiz ve run-flat araçlarda nöbetçi lastikçiye sevk',
      'Emniyet şeridinde yüksek görünürlüklü ışıklı koni güvenliği'
    ]
  },
  {
    slug: 'motosiklet-cekici',
    name: 'Motosiklet Çekici & Nakliye',
    shortName: 'Motosiklet Çekici',
    tag: 'Özel Kıskaçlı',
    img: 'svc-motosiklet-clean',
    cardDesc: 'Scooter, naked, racing, chopper ve enduro motosikletler için ön tekerlek kıskacıyla dik ve çiziksiz taşıma.',
    bullets: [
      'Çelik ön tekerlek sabitleme kıskacı (wheel chock)',
      'Grenaj ve gidona zarar vermeyen yumuşak tekstil sapanlar',
      'Servis, muayene ve şehirlerarası motosiklet nakliyesi'
    ]
  },
  {
    slug: 'ticari-osb-cekici',
    name: 'Ticari, Panelvan & OSB Çekici',
    shortName: 'Ticari Araç Çekici',
    tag: 'Uzun Şasi Platform',
    img: 'svc-ticari-panelvan',
    cardDesc: 'GOSB, TOSB, Güzeller OSB ve Dilovası’nda uzun şasi panelvan, servis minibüsü ve kamyonetler için ağır hizmet platform.',
    bullets: [
      'Maxi-uzun panelvan ve 16+1 minibüslere uyumlu geniş kasa',
      'OSB tesis ve lojistik sahalarında hızlı vardiya desteği',
      'Yetkili ticari servislere ve Gebze Sanayi’ye doğrudan nakil'
    ]
  },
  {
    slug: 'sehirlerarasi-arac-tasima',
    name: 'Şehirlerarası Araç Taşıma',
    shortName: 'Şehirlerarası Taşıma',
    tag: '81 İl Transfer',
    img: 'gal-gunbatimi',
    cardDesc: 'Gebze çıkışlı veya Gebze varışlı sıfır km, ikinci el, lüks ve arızalı araçlar için kapıdan kapıya tekli özel transfer.',
    bullets: [
      'İstanbul, Ankara, İzmir, Bursa, Antalya ve 81 ile aktarmasız nakil',
      'Yükleme ve teslimatta fotoğraflı kontrol tutanağı',
      'Köprü ve otoyol dahil telefonda net sabit fiyat garantisi'
    ]
  }
];

module.exports = { SERVICES };
