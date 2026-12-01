// Hafif anonim sayım sunucusu (Cloudflare Worker + D1).
// - POST /v1/o  : olayları doğrular, günlük sayaçlara ekler. Ham istek, IP ya da zaman damgası SAKLANMAZ.
// - GET /v1/rapor?token=…[&bicim=csv][&from=YYYY-MM-DD] : okuma anahtarıyla sayaçlar
// - zamanlanmış görev: 13 aydan eski sayaçları siler
// Bu dosyada console.* kullanılmaz; wrangler.toml'da kayıtlar (observability) kapalıdır.
import { dogrula } from './izinler.js';

const EN_FAZLA_OLAY = 50;
const EN_FAZLA_GOVDE = 32 * 1024;
const HIZ_PENCERE_MS = 60_000, HIZ_SINIR = 30;      // IP başına dakikada 30 istek
const hiz = new Map();                                // yalnızca bellekte; diske, veritabanına ya da kayda yazılmaz
let hizTemizlik = 0;

function hizAsildi(ip, simdi) {
  if (simdi - hizTemizlik > HIZ_PENCERE_MS) { hiz.clear(); hizTemizlik = simdi; }
  if (!ip) return false;
  const n = (hiz.get(ip) || 0) + 1; hiz.set(ip, n);
  return n > HIZ_SINIR;
}
export const _hizSifirla = () => { hiz.clear(); hizTemizlik = 0; };

/** Türkiye günü (UTC+3) */
export function gunTR(ms) { return new Date(ms + 3 * 3600_000).toISOString().slice(0, 10); }

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, GET, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' };
const yanit = (durum, govde, tur = 'application/json; charset=utf-8') =>
  new Response(typeof govde === 'string' ? govde : JSON.stringify(govde), { status: durum, headers: { 'content-type': tur, 'cache-control': 'no-store', ...CORS } });

async function olaylar(req, env, simdi) {
  if (hizAsildi(req.headers.get('cf-connecting-ip'), simdi)) return yanit(429, { hata: 'çok sık' });
  const metin = await req.text();
  if (metin.length > EN_FAZLA_GOVDE) return yanit(413, { hata: 'büyük' });
  let j; try { j = JSON.parse(metin); } catch (_) { return yanit(400, { hata: 'json' }); }
  if (!j || typeof j !== 'object' || Array.isArray(j) || Object.keys(j).some(k => k !== 'o') || !Array.isArray(j.o)) return yanit(400, { hata: 'biçim' });
  if (j.o.length === 0) return yanit(200, { ok: 0 });
  if (j.o.length > EN_FAZLA_OLAY) return yanit(400, { hata: 'fazla olay' });
  const satirlar = [];
  for (const o of j.o) { const r = dogrula(o); if (typeof r === 'string') return yanit(400, { hata: r }); satirlar.push(r); }
  const gun = gunTR(simdi);
  const st = env.DB.prepare('INSERT INTO sayac (gun, olay, p, v, g, h, ek, adet) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 1) ON CONFLICT (gun, olay, p, v, g, h, ek) DO UPDATE SET adet = adet + 1');
  await env.DB.batch(satirlar.map(r => st.bind(gun, r.olay, r.p, r.v, r.g, r.h, r.ek)));
  return yanit(200, { ok: satirlar.length });
}

async function rapor(url, env) {
  const tok = url.searchParams.get('token') || '';
  if (!env.OKUMA_ANAHTARI || tok.length < 16 || tok !== env.OKUMA_ANAHTARI) return yanit(401, { hata: 'anahtar' });
  const from = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get('from') || '') ? url.searchParams.get('from') : '0000-00-00';
  const { results } = await env.DB.prepare('SELECT gun, olay, p, v, g, h, ek, adet FROM sayac WHERE gun >= ?1 ORDER BY gun, olay, p, v, g, h, ek').bind(from).all();
  if (url.searchParams.get('bicim') === 'csv') {
    const esc = s => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
    return yanit(200, ['gun,olay,p,v,g,h,ek,adet', ...results.map(r => [r.gun, r.olay, r.p, r.v, r.g, r.h, r.ek, r.adet].map(esc).join(','))].join('\n') + '\n', 'text/csv; charset=utf-8');
  }
  return yanit(200, { satirlar: results });
}

export async function temizle(env, simdi) {
  const sinir = new Date(simdi + 3 * 3600_000); sinir.setUTCMonth(sinir.getUTCMonth() - 13);
  await env.DB.prepare('DELETE FROM sayac WHERE gun < ?1').bind(sinir.toISOString().slice(0, 10)).run();
}

export default {
  async fetch(req, env, ctx, simdi = Date.now()) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    try {
      if (url.pathname === '/v1/o' && req.method === 'POST') return await olaylar(req, env, simdi);
      if (url.pathname === '/v1/rapor' && req.method === 'GET') return await rapor(url, env);
      return yanit(404, { hata: 'yok' });
    } catch (_) { return yanit(500, { hata: 'sunucu' }); }
  },
  async scheduled(_olay, env) { await temizle(env, Date.now()); }
};
