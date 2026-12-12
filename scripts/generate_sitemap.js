'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ (GEBZE) — SITEMAP.XML, ROBOTS.TXT, LLMS.TXT, NETLIFY.TOML, MANIFEST
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const { SITE_URL, BUSINESS } = require('../data/business');
const { REGIONS } = require('../data/regions');
const { REGIONS_CONTENT_1 } = require('../data/regions-content-1');
const { REGIONS_CONTENT_2 } = require('../data/regions-content-2');
const { REGIONS_CONTENT_3 } = require('../data/regions-content-3');
const { REGIONS_CONTENT_4 } = require('../data/regions-content-4');
const { SERVICES } = require('../data/services');
const { BLOG_DETAIL } = require('../data/blog-detail');
const ALL_RC = { ...REGIONS_CONTENT_1, ...REGIONS_CONTENT_2, ...REGIONS_CONTENT_3, ...REGIONS_CONTENT_4 };

const ROOT = path.resolve(__dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: '/', priority: '1.0', changefreq: 'weekly', img: BUSINESS.heroImage.base, imgTitle: 'Çayırova Oto Çekici ve 7/24 Oto Kurtarma' },
  { loc: '/bolgeler/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/hizmetler/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/blog/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/hakkimizda.html', priority: '0.7', changefreq: 'monthly' },
  { loc: '/galeri.html', priority: '0.7', changefreq: 'monthly' },
  { loc: '/iletisim.html', priority: '0.8', changefreq: 'monthly' },
  { loc: '/gizlilik-politikasi.html', priority: '0.4', changefreq: 'yearly' },
  ...REGIONS.map(r => ({
    loc: `/bolgeler/${r.slug}-oto-cekici.html`,
    priority: r.featured ? '0.9' : '0.8',
    changefreq: 'weekly',
    img: (ALL_RC[r.slug] && ALL_RC[r.slug].heroImg) || BUSINESS.heroImage.base,
    imgTitle: `${r.name} 7/24 Oto Çekici ve Oto Kurtarma`
  })),
  ...SERVICES.map(s => ({ loc: `/hizmetler/${s.slug}.html`, priority: '0.85', changefreq: 'monthly', img: s.img, imgTitle: `${s.name} — ${BUSINESS.name}` })),
  ...BLOG_DETAIL.map(b => ({ loc: `/blog/${b.slug}.html`, priority: '0.75', changefreq: 'monthly', img: b.img, imgTitle: b.title }))
];

// 1. sitemap.xml (Google Image Sitemap destekli)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(u => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${u.img ? `
    <image:image>
      <image:loc>${SITE_URL}/images/${u.img}.webp</image:loc>
      <image:title>${u.imgTitle.replace(/&/g, '&amp;')}</image:title>
    </image:image>` : ''}
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. robots.txt (AdsBot-Google & Googlebot serbest)
const robotsTxt = `User-agent: *
Allow: /

User-agent: AdsBot-Google
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

// 3. llms.txt
const llmsTxt = `# ${BUSINESS.name} — Çayırova & Gebze 7/24 Oto Çekici & Oto Kurtarma

> ${BUSINESS.slogan}

- Telefon: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneTel})
${BUSINESS.email ? `- E-Posta: ${BUSINESS.email}\n` : ''}- Adres: ${BUSINESS.address.street}, ${BUSINESS.address.postalCode} ${BUSINESS.address.locality}/${BUSINESS.address.region}
- Çalışma Saatleri: ${BUSINESS.hours}
- Web: ${SITE_URL}/

## Hizmetler
${SERVICES.map(s => `- ${s.name}: ${SITE_URL}/hizmetler/${s.slug}.html`).join('\n')}

## Hizmet Bölgeleri (${REGIONS.length} Bölge)
${REGIONS.map(r => `- ${r.name} Çekici (${r.eta}): ${SITE_URL}/bolgeler/${r.slug}-oto-cekici.html`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

// 4. netlify.toml
const netlifyToml = `[build]
  publish = "."

[build.processing]
  skip_processing = false

[build.processing.html]
  pretty_urls = false

[build.processing.css]
  bundle = true
  minify = true

[build.processing.js]
  bundle = false
  minify = true

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/css/*"
  [headers.values]
    Cache-Control = "public, max-age=604800"

[[headers]]
  for = "/js/*"
  [headers.values]
    Cache-Control = "public, max-age=604800"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "SAMEORIGIN"
    Referrer-Policy = "strict-origin-when-cross-origin"
`;
fs.writeFileSync(path.join(ROOT, 'netlify.toml'), netlifyToml, 'utf8');

// 5. site.webmanifest
const manifest = {
  name: `${BUSINESS.name} — 7/24 Acil Oto Çekici`,
  short_name: BUSINESS.shortName,
  start_url: '/',
  display: 'standalone',
  background_color: '#F7F7F5',
  theme_color: '#4F46E5',
  icons: [
    { src: '/images/favicon.svg', sizes: 'any', type: 'image/svg+xml' }
  ]
};
fs.writeFileSync(path.join(ROOT, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');

console.log(`✅ sitemap.xml (${urls.length} URL), robots.txt, llms.txt, netlify.toml ve site.webmanifest üretildi!`);
