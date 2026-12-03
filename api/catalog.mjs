const catalog = 'https://raw.githubusercontent.com/Twis06/metamachine-harness/main/index.html';

export default async function handler(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return response.status(405).end();
  }

  try {
    const upstream = await fetch(catalog, { signal: AbortSignal.timeout(8000) });
    if (!upstream.ok) throw new Error('Catalog unavailable');
    const html = await upstream.text();
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    response.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=60, stale-if-error=86400');
    return response.status(200).end(request.method === 'HEAD' ? undefined : html);
  } catch {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    return response.status(503).end('<p>The catalog is temporarily unavailable. <a href="https://github.com/Twis06/metamachine-harness#readme">Read the public catalog on GitHub</a>.</p>');
  }
}
