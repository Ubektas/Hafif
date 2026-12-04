// Sunucu birim testi: D1 yerine Node'un yerleşik SQLite'ı (aynı SQL). Çalıştırma: node --test sunucu/sayac/test/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import worker, { gunTR, temizle, _hizSifirla } from '../src/index.js';
import { OLAYLAR } from '../src/izinler.js';

function d1() {
  const db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const prep = sql => { const st = db.prepare(sql); let args = [];
    const o = { bind: (...a) => { const b = prep(sql); b._args = a; return b; }, _args: args,
      run: async () => { st.run(...o._args); return {}; }, all: async () => ({ results: st.all(...o._args) }) }; return o; };
  return { db, DB: { prepare: prep, batch: async L => { for (const s of L) await s.run(); return []; } } };
}
const T = Date.UTC(2026, 11, 1, 20, 30); // 1 Ara 23:30 TR
const gonder = (env, govde, ip = '198.51.100.7', simdi = T) => worker.fetch(new Request('https://x/v1/o', { method: 'POST', body: typeof govde === 'string' ? govde : JSON.stringify(govde), headers: { 'content-type': 'text/plain', 'cf-connecting-ip': ip } }), env, {}, simdi);
const ol = (e, ek = {}) => Object.assign({ e, p: 'android', v: '2.0.19', g: 3, h: '2026-W49' }, ek);
const tumSatirlar = db => db.prepare('SELECT * FROM sayac').all();

test('geçerli olaylar sayaçlara eklenir, aynı satır adet +1', async () => {
  _hizSifirla(); const { db, DB } = d1(); const env = { DB };
  const r = await gonder(env, { o: [ol('kayit', { tur: 'su', gecmis: 'hayir' }), ol('kayit', { tur: 'su', gecmis: 'hayir' }), ol('acilis')] });
  assert.equal(r.status, 200);
  const L = tumSatirlar(db);
  assert.equal(L.length, 2);
  const su = L.find(x => x.olay === 'kayit');
  assert.deepEqual({ ...su }, { gun: '2026-12-01', olay: 'kayit', p: 'android', v: '2.0.19', g: '3', h: '2026-W49', ek: 'gecmis=hayir&tur=su', adet: 2 });
});

test('Türkiye günü: 21:30 UTC ertesi gün sayılır', () => { assert.equal(gunTR(Date.UTC(2026, 11, 1, 21, 30)), '2026-12-02'); });

test('izinsiz olay, alan ya da değer → 400 ve hiçbir şey yazılmaz', async () => {
  _hizSifirla();
  const kotu = [
    { o: [ol('bilinmeyen')] },
    { o: [ol('kayit', { tur: 'su', gecmis: 'hayir', kg: 88.6 })] },          // sayı değeri
    { o: [ol('kayit', { tur: 'su', gecmis: 'hayir', not: 'merhaba' })] },     // serbest metin
    { o: [ol('kayit', { tur: 'ilac', gecmis: 'hayir' })] },                   // listede olmayan değer
    { o: [ol('kayit', { tur: 'su' })] },                                     // eksik alan
    { o: [ol('acilis', { id: 'abc123' })] },                                   // kimlik
    { o: [ol('acilis', { t: 1796137248378 })] },                               // zaman damgası
    { o: [Object.assign(ol('acilis'), { p: 'web' })] },
    { o: [Object.assign(ol('acilis'), { v: '2.0.19 Samsung' })] },
    { o: [Object.assign(ol('acilis'), { g: 31 })] },
    { o: [Object.assign(ol('acilis'), { g: 2.5 })] },
    { o: [Object.assign(ol('acilis'), { h: '2026-12-01' })] },
    { o: [ol('acilis')], x: 1 },
    { o: Array(51).fill(ol('acilis')) },
    '{bozuk', '[]'
  ];
  for (const k of kotu) { const { db, DB } = d1(); const r = await gonder({ DB }, k); assert.equal(r.status, 400, JSON.stringify(k).slice(0, 80)); assert.equal(tumSatirlar(db).length, 0); }
});

test('her olay türü en az bir geçerli örnekle kabul edilir; isteğe bağlı alan', async () => {
  _hizSifirla(); const { db, DB } = d1();
  const o = Object.entries(OLAYLAR).map(([e, t]) => { const x = ol(e); for (const [k, v] of Object.entries(t)) if (!k.startsWith('?')) x[k] = v[0]; return x; });
  o.push(ol('degerlendirme', { tetik: 'pdf', yer: 'otomatik' }), Object.assign(ol('acilis'), { g: '60+', p: 'ios' }));
  const r = await gonder({ DB }, { o }); assert.equal(r.status, 200); assert.equal(tumSatirlar(db).length, o.length);
});

test('IP hiçbir yerde saklanmaz (veritabanı ve yanıt)', async () => {
  _hizSifirla(); const { db, DB } = d1(); const ip = '203.0.113.99';
  const r = await gonder({ DB }, { o: [ol('acilis')] }, ip);
  const govde = await r.text();
  const dok = JSON.stringify(tumSatirlar(db)) + JSON.stringify(db.prepare("SELECT sql FROM sqlite_master").all()) + govde;
  assert.ok(!dok.includes(ip) && !dok.includes('203.0.113'));
  const kod = fs.readFileSync(new URL('../src/index.js', import.meta.url), 'utf8') + fs.readFileSync(new URL('../src/izinler.js', import.meta.url), 'utf8');
  assert.ok(!/console\./.test(kod.replace(/\/\/.*$/gm, '')), 'kodda console.* var');
  const toml = fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8');
  assert.match(toml, /\[observability\]\s*\nenabled = false/); assert.match(toml, /\[observability\.logs\]\s*\nenabled = false/);
  assert.ok(!/OKUMA_ANAHTARI\s*=/.test(toml), 'okuma anahtarı toml içinde');
});

test('hız sınırı: aynı IP dakikada 30 istekten sonra 429', async () => {
  _hizSifirla(); const { DB } = d1(); let son;
  for (let i = 0; i < 31; i++) son = await gonder({ DB }, { o: [ol('acilis')] }, '192.0.2.1');
  assert.equal(son.status, 429);
  assert.equal((await gonder({ DB }, { o: [ol('acilis')] }, '192.0.2.2')).status, 200);
  assert.equal((await gonder({ DB }, { o: [ol('acilis')] }, '192.0.2.1', T + 61_000)).status, 200);
});

test('rapor: anahtarsız 401, anahtarla JSON ve CSV', async () => {
  _hizSifirla(); const { DB } = d1(); const env = { DB, OKUMA_ANAHTARI: 'k'.repeat(32) };
  await gonder(env, { o: [ol('kayit', { tur: 'kilo', gecmis: 'evet' })] });
  const al = q => worker.fetch(new Request('https://x/v1/rapor' + q), env, {}, T);
  assert.equal((await al('')).status, 401);
  assert.equal((await al('?token=yanlis' + 'x'.repeat(20))).status, 401);
  const j = await (await al('?token=' + 'k'.repeat(32))).json();
  assert.equal(j.satirlar.length, 1); assert.equal(j.satirlar[0].adet, 1);
  const c = await (await al('?token=' + 'k'.repeat(32) + '&bicim=csv')).text();
  assert.ok(c.startsWith('gun,olay,p,v,g,h,ek,adet\n2026-12-01,kayit,android,2.0.19,3,2026-W49,gecmis=evet&tur=kilo,1'));
  assert.equal((await worker.fetch(new Request('https://x/v1/rapor?token=' + 'k'.repeat(32)), { DB }, {}, T)).status, 401, 'anahtar tanımlı değilse rapor kapalı');
});

test('13 aydan eski sayaçlar silinir', async () => {
  _hizSifirla(); const { db, DB } = d1();
  db.prepare("INSERT INTO sayac VALUES ('2025-10-30','acilis','android','2.0.1','0','2025-W44','',5),('2025-11-02','acilis','android','2.0.1','0','2025-W44','',5)").run();
  await temizle({ DB }, T);
  assert.deepEqual(tumSatirlar(db).map(x => x.gun), ['2025-11-02']);
});

test('CORS ön isteği ve bilinmeyen yol', async () => {
  const r = await worker.fetch(new Request('https://x/v1/o', { method: 'OPTIONS' }), {}, {}, T);
  assert.equal(r.status, 204); assert.equal(r.headers.get('access-control-allow-origin'), '*');
  assert.equal((await worker.fetch(new Request('https://x/'), {}, {}, T)).status, 404);
});

test('/git/<kaynak>: iPhone → App Store (pt, ct), Android → Play (utm_source), masaüstü → indirme sayfası; sayaç artar', async () => {
  _hizSifirla(); const { db, DB } = d1(); const env = { DB, APPLE_PT: '123456789' };
  const UA = { ios: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Instagram 350.0', and: 'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 Instagram 350.0 Android', pc: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130' };
  const git = (y, ua, ip = '198.51.100.9') => worker.fetch(new Request('https://x/git/' + y, { headers: { 'user-agent': ua, 'cf-connecting-ip': ip } }), env, {}, T);
  const a = await git('instagram', UA.ios), b = await git('instagram', UA.and), c = await git('instagram', UA.pc);
  assert.equal(a.status, 302); assert.equal(a.headers.get('location'), 'https://apps.apple.com/app/apple-store/id6830226671?pt=123456789&ct=instagram&mt=8');
  assert.equal(b.headers.get('location'), 'https://play.google.com/store/apps/details?id=com.ugurbektas.hafif&referrer=utm_source%3Dinstagram%26utm_medium%3Dlink');
  assert.equal(c.headers.get('location'), 'https://ubektas.github.io/hafif-gizlilik/indir/');
  await git('instagram', UA.ios);
  const L = tumSatirlar(db).map(x => `${x.olay}|${x.p}|${x.ek}|${x.adet}`).sort();
  assert.deepEqual(L, ['tiklama|android|kaynak=instagram|1', 'tiklama|diger|kaynak=instagram|1', 'tiklama|ios|kaynak=instagram|2']);
});

test('/git: listede olmayan kaynak "diger"; bağlantı önizleme botları ve HEAD sayılmaz; User-Agent ve IP saklanmaz', async () => {
  _hizSifirla(); const { db, DB } = d1(); const env = { DB };
  const r = await worker.fetch(new Request('https://x/git/<script>', { headers: { 'user-agent': 'Mozilla/5.0 (iPhone)' } }), env, {}, T);
  assert.equal(r.headers.get('location'), 'https://apps.apple.com/app/apple-store/id6830226671?ct=diger&mt=8', 'pt boşsa pt\'siz');
  for (const ua of ['facebookexternalhit/1.1', 'WhatsApp/2.23', 'Mozilla/5.0 (compatible; Googlebot/2.1)', 'TelegramBot (like TwitterBot)'])
    assert.equal((await worker.fetch(new Request('https://x/git/instagram', { headers: { 'user-agent': ua } }), env, {}, T)).status, 302);
  await worker.fetch(new Request('https://x/git/instagram', { method: 'HEAD', headers: { 'user-agent': 'Mozilla/5.0 (iPhone)' } }), env, {}, T);
  const L = tumSatirlar(db);
  assert.deepEqual(L.map(x => x.ek + ':' + x.adet), ['kaynak=diger:1']);
  assert.ok(!JSON.stringify(L).includes('Mozilla') && !JSON.stringify(L).includes('iPhone'));
});

test('kurulum_bitti.kaynak isteğe bağlı ve yalnızca listeden', async () => {
  _hizSifirla(); const { DB } = d1();
  const k = (ek) => gonder({ DB }, { o: [ol('kurulum_bitti', Object.assign({ igne: 'evet', hedef: 'var', yedekten: 'hayir' }, ek))] });
  assert.equal((await k({})).status, 200);
  for (const v of ['instagram', 'uretici-3', 'google-arama', 'google_ads', 'organik', 'diger']) assert.equal((await k({ kaynak: v })).status, 200, v);
  for (const v of ['gclid=Cj0KCQ', 'utm_source=instagram', 'facebook']) assert.equal((await k({ kaynak: v })).status, 400, v);
});

test('wrangler.toml: Apple kampanya pt değeri; App Store bağlantısı Apple\'ın ürettiğiyle birebir', async () => {
  const toml = fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8'); const pt = /APPLE_PT = "(\d+)"/.exec(toml)[1];
  assert.equal(pt, '129732609');
  const { DB } = d1(); _hizSifirla();
  const r = await worker.fetch(new Request('https://x/git/instagram', { headers: { 'user-agent': 'Mozilla/5.0 (iPhone)' } }), { DB, APPLE_PT: pt }, {}, T);
  assert.equal(r.headers.get('location'), 'https://apps.apple.com/app/apple-store/id6830226671?pt=129732609&ct=instagram&mt=8');
});

test('/git/google-arama: izinli kaynak olarak sayılır, App Store bağlantısında ct=google-arama', async () => {
  const { DB } = d1();
  const r = await worker.fetch(new Request('https://x/git/google-arama', { headers: { 'user-agent': 'Mozilla/5.0 (iPhone)' } }), { DB, APPLE_PT: '129732609' }, {}, Date.UTC(2026, 11, 4, 10));
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), 'https://apps.apple.com/app/apple-store/id6830226671?pt=129732609&ct=google-arama&mt=8');
});
