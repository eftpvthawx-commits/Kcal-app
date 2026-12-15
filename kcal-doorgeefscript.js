// Kcal doorgeefscript (Cloudflare Worker) — engineered by Axel Tinus
// Haalt een receptpagina op voor de Kcal-app, want een browser-app mag andere sites niet zelf uitlezen.
// Elke persoon heeft een eigen sleutel (te vinden in Kcal: Profiel → Recepten van internet).
// Zet elke sleutel tussen aanhalingstekens, met een komma ertussen. Iemand verwijderen = zijn regel weghalen.
const SLEUTELS = [
  'PLAK-HIER-SLEUTEL-AXEL',     // Axel
  'PLAK-HIER-SLEUTEL-PERSOON-2' // tweede persoon
];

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
    const sleutel = request.headers.get('x-kcal-key') || '';
    if (sleutel.length < 12 || sleutel.startsWith('PLAK') || !SLEUTELS.includes(sleutel)) return antwoord('Geen toegang', 403);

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
