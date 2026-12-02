const CANONICAL_ORIGIN = 'https://www.greenvatika.co';
const REDIRECT_HOSTS = new Set(['greenvatika.co', 'green-vatika.pages.dev']);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const STATIC_EXT_RE =
  /\.(?:webp|jpe?g|png|gif|svg|ico|css|js|mjs|woff2?|ttf|eot|xml|txt|json|map|pdf|webm|mp4)$/i;

function withHeaders(response, extraHeaders = {}) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(k)) {
      headers.set(k, v);
    }
  }
  for (const [k, v] of Object.entries(extraHeaders)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  // Consolidate apex and bare pages.dev root traffic to canonical www host
  if (REDIRECT_HOSTS.has(url.hostname)) {
    return Response.redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 301);
  }

  const assetResponse = await env.ASSETS.fetch(request);

  if (
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/robots.txt' ||
    url.pathname === '/llms.txt'
  ) {
    return withHeaders(assetResponse, {
      'Cache-Control': 'public, max-age=86400',
    });
  }

  if (assetResponse.status !== 404) {
    return withHeaders(assetResponse);
  }

  // Only fall back to SPA index shell for non-asset GET/HEAD routes
  const isNavMethod = request.method === 'GET' || request.method === 'HEAD';
  if (!isNavMethod || STATIC_EXT_RE.test(url.pathname)) {
    return withHeaders(assetResponse);
  }

  const indexUrl = new URL('/', request.url);
  const indexResponse = await env.ASSETS.fetch(
    new Request(indexUrl.toString(), {
      method: request.method,
      headers: request.headers,
    })
  );

  return withHeaders(
    new Response(indexResponse.body, {
      status: 200,
      headers: indexResponse.headers,
    })
  );
}
