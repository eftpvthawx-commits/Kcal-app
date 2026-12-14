// Kcal doorgeefscript (Cloudflare Worker) — engineered by Axel Tinus
// Haalt een receptpagina op voor de Kcal-app, want een browser-app mag andere sites niet zelf uitlezen.
// 1. Kopieer in Kcal (Profiel → Recepten van internet) de sleutel.
// 2. Plak die hieronder tussen de aanhalingstekens, in plaats van PLAK-HIER-DE-SLEUTEL.
const SLEUTEL = 'PLAK-HIER-DE-SLEUTEL';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'x-kcal-key',
  'Access-Control-Max-Age': '86400'
};
const antwoord = (tekst, status) => new Response(tekst, { status, headers: { ...CORS, 'Content-Type': 'text/plain; charset=utf-8' } });

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'GET') return antwoord('Alleen GET', 405);
    if (SLEUTEL.startsWith('PLAK') || request.headers.get('x-kcal-key') !== SLEUTEL) return antwoord('Geen toegang', 403);

    let doel;
    try { doel = new URL(new URL(request.url).searchParams.get('url')); } catch { return antwoord('Ongeldige link', 400); }
    if (doel.protocol !== 'https:' || /^(localhost|\d+\.\d+\.\d+\.\d+|\[)/i.test(doel.hostname)) return antwoord('Alleen https-websites', 400);

    let r;
    try {
      r = await fetch(doel.toString(), {
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml',
          'Accept-Language': 'nl-NL,nl;q=0.9,en;q=0.8'
        }
      });
    } catch { return antwoord('Site niet bereikbaar', 502); }
    if (!(r.headers.get('content-type') || '').includes('html')) return antwoord('Geen webpagina', 415);
    const html = await r.text();
    if (html.length > 5_000_000) return antwoord('Pagina te groot', 413);
    return new Response(html, { status: r.status, headers: { ...CORS, 'Content-Type': 'text/html; charset=utf-8' } });
  }
};
