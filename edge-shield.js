// Getpin Ads Guard v7.0 — Server-Side (Edge) Ghost Click Shield for Emre Çekici (cayirovaotocekici.com)
// Intercepts ONLY paid (?gclid/wbraid/gbraid) HTML requests; organic & static requests pass directly to ASSETS at 0ms!

const EDGE_ENDPOINT = 'https://getpin-ads-guard.getpindijital.workers.dev/api/edge-hit';
const SITE_ID = 'gebze-emr';
const STATIC_EXT_RE = /\.(?:css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|xml|txt|json|webmanifest|map|pdf|mp4|webm)$/i;

export default {
  async fetch(request, env, ctx) {
    try {
      if (request.method === 'GET') {
        const url = new URL(request.url);
        if (!STATIC_EXT_RE.test(url.pathname)) {
          const gclid = url.searchParams.get('gclid') || '';
          const wbraid = url.searchParams.get('wbraid') || '';
          const gbraid = url.searchParams.get('gbraid') || '';

          if (gclid || wbraid || gbraid) {
            const secret = String(env.EDGE_SHIELD_SECRET || '').trim();
            if (secret) {
              const cf = request.cf || {};
              const payload = {
                site: SITE_ID,
                ip: request.headers.get('cf-connecting-ip') || '',
                ua: request.headers.get('user-agent') || '',
                country: cf.country || request.headers.get('cf-ipcountry') || '',
                city: cf.city || '',
                region: cf.region || '',
                asn: Number(cf.asn || 0),
                asOrg: cf.asOrganization || '',
                path: url.pathname,
                gclid,
                wbraid,
                gbraid,
                term: url.searchParams.get('utm_term') || ''
              };

              const ctrl = new AbortController();
              const timer = setTimeout(() => ctrl.abort(), 750);
              try {
                const fetcher = env.ADS_GUARD ? env.ADS_GUARD.fetch.bind(env.ADS_GUARD) : fetch;
                const targetUrl = env.ADS_GUARD ? 'https://ads-guard.internal/api/edge-hit' : EDGE_ENDPOINT;
                const resp = await fetcher(targetUrl, {
                  method: 'POST',
                  headers: {
                    'content-type': 'application/json',
                    'x-edge-secret': secret
                  },
                  body: JSON.stringify(payload),
                  signal: ctrl.signal
                });
                clearTimeout(timer);
                if (resp.ok) {
                  const data = await resp.json();
                  if (data && data.block && data.blockHtml) {
                    return new Response(data.blockHtml, {
                      status: 403,
                      headers: {
                        'content-type': 'text/html; charset=utf-8',
                        'cache-control': 'no-store, no-cache, must-revalidate',
                        'x-robots-tag': 'noindex, nofollow, noarchive'
                      }
                    });
                  }
                }
              } catch {
                clearTimeout(timer);
              }
            }
          }
        }
      }
    } catch {
      // Fail-open: never break normal site rendering
    }

    return env.ASSETS.fetch(request);
  }
};
