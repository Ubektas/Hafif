// Anonim kullanım sayımı (2.0.19) testi. Tarayıcıda www/index.html, sahte telefon eklentileri; uygulamanın gönderdiği istekler
// GERÇEK sunucu koduna (sunucu/sayac/src/index.js) yönlendirilir, veritabanı Node'un yerleşik SQLite'ı. Böylece uygulama ile
// sunucunun izin listesinin uyuştuğu da sınanır. Çalıştırma: node tests/sayac.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const { DatabaseSync } = require('node:sqlite');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-sayac-test.html'), URL_ = 'file://' + KOPYA;
const SUNUCU = 'https://sayac.test/v1/o';
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={sayKaynakSinif,render,save,closeSheet,openSheet,setSel,openPaywall,showCelebration,sayGonder,remBuild,remSchedule,askReview,doRestore,set pendingRestore(v){pendingRestore=v},get S(){return S},setTab(t){tab=t},get tab(){return tab}};\n' + h.slice(son)); }

let gecen = 0, kalan = 0;
const ok = (ad, k, d) => { k ? gecen++ : kalan++; console.log(k ? '✓' : '✗', ad, !k && d !== undefined ? '→ ' + JSON.stringify(d).slice(0, 400) : ''); };
const gun = (z, n) => { const x = new Date(z + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const T0 = '2026-12-08';   // Salı

function sahte({ izin, ios, abone, ref, magaza, ortam }) {
  window.__bf = { review: 0, istek: 0 }; const pend = new Map(); window.__pend = pend; window.__listeners = {};
  let perm = izin;
  const LN = { registerActionTypes: async () => ({}), checkPermissions: async () => ({ display: perm }),
    requestPermissions: async () => { if (perm === 'prompt') perm = window.__izinCevap || 'granted'; return { display: perm }; },
    getPending: async () => ({ notifications: [...pend.values()] }), schedule: async ({ notifications }) => { notifications.forEach(n => pend.set(+n.id, n)); return {}; },
    cancel: async ({ notifications }) => { notifications.forEach(n => pend.delete(+n.id)); } };
  window.__acilan = []; window.open = u => { window.__acilan.push(u); return null; };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => ios ? 'ios' : 'android',
    Plugins: { LocalNotifications: LN, InAppReview: { requestReview: async () => { window.__bf.review++; } }, App: { getLaunchUrl: async () => ({}), exitApp() {}, addListener() { return { remove() {} }; } },
      HafifWidget: { refresh: async () => {}, ortam: async () => { if (ortam === 'hata') throw new Error('x'); return { debug: !magaza }; }, kaynak: async () => { window.__refOkundu = (window.__refOkundu || 0) + 1; if (ref === undefined) throw new Error('yok'); return { referrer: ref }; }, count: async () => ({ count: 0 }), pin: async () => ({ supported: false }) } },
    addListener: (p, ev, fn) => { window.__listeners[ev] = fn; return { remove() {} }; } };
  const faz = m => ({ price: (m / 1e6).toFixed(2).replace('.', ',') + ' ₺', priceMicros: m, currency: 'TRY', billingPeriod: 'P1Y', paymentMode: 'PayAsYouGo' });
  const offer = (id, m) => ({ id, pricingPhases: [faz(m)], order: async () => window.__siparis === 'iptal' ? { code: 6777006, message: 'iptal' } : window.__siparis === 'hata' ? { code: 1, message: 'x' } : undefined });
  const deneme = Object.assign(offer('hafif_plus@yillik@deneme7', 39990000), {}); deneme.pricingPhases = [{ price: '0', priceMicros: 0, currency: 'USD', billingPeriod: 'P1W', paymentMode: 'FreeTrial' }, Object.assign(faz(39990000), { currency: 'USD', price: '$39.99' })];
  const urun = { id: 'hafif_plus', get offers() { return [offer('hafif_plus@aylik', 99990000), offer('hafif_plus@uc-aylik', 249990000), offer('hafif_plus@yillik', 499990000)].concat(window.__denemeTeklif ? [deneme] : []); } };
  const z = { approved() { return z; }, verified() { return z; }, receiptUpdated() { return z; }, productUpdated() { return z; }, finished() { return z; } };
  window.CdvPurchase = { Platform: { GOOGLE_PLAY: 'g', APPLE_APPSTORE: 'a' }, ProductType: { PAID_SUBSCRIPTION: 's' }, ErrorCode: { PAYMENT_CANCELLED: 6777006 },
    store: { register() {}, when: () => z, initialize: async () => [], update: async () => {}, error() {}, get: id => id === 'hafif_plus' ? urun : null, owned: () => !!abone, restorePurchases: async () => {} } };
  if (ortam === 'yok') delete window.Capacitor.Plugins.HafifWidget.ortam;
  try { localStorage.setItem('hf-sayac-url', 'https://sayac.test/v1/o'); } catch (_) {}
}
const hesap = (since, o = {}) => ({ profile: Object.assign({ startWeight: 96, goalWeight: 82, heightCm: 176, intervalDays: 7, onboarded: true, disclaimer: since, since, proteinGoal: 110, waterGoal: 2500, noCelebrate: true, trialEndSeen: since,
    rem: { on: false }, remHide: 1, ilkHafta: since, erkenMig: since, usesShots: true, sayimNotu: 1 }, o.profile || {}),
  weights: o.weights || [{ id: 'w1', date: gun(since, 0), kg: 96, t: 1 }], shots: o.shots || [], daily: o.daily || {}, steps: {},
  supps: [{ id: 'a', name: 'D vitamini', slot: 'sabah', days: [0, 1, 2, 3, 4, 5, 6], from: since }] });

let db, W, IZ;
function d1() { db = new DatabaseSync(':memory:'); db.exec(fs.readFileSync(path.join(ROOT, 'sunucu/sayac/schema.sql'), 'utf8'));
  const prep = sql => { const st = db.prepare(sql); const o = { _a: [], bind: (...a) => { const b = prep(sql); b._a = a; return b; }, run: async () => { st.run(...o._a); return {}; }, all: async () => ({ results: st.all(...o._a) }) }; return o; };
  return { prepare: prep, batch: async L => { for (const s of L) await s.run(); return []; } }; }
const sunucuSatir = () => db.prepare('SELECT olay, p, v, g, h, ek, adet FROM sayac ORDER BY olay, ek').all().map(x => ({ ...x }));

async function ac(b, { zaman, S, izin = 'granted', ios = false, abone = false, ag = 'acik', ref, magaza, ortam }) {
  const ctx = await b.newContext({ locale: 'tr-TR', viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  const istekler = []; const durum = { ag };
  await p.route(SUNUCU, async route => {
    const govde = route.request().postData(); istekler.push(govde); try { for (const o of JSON.parse(govde).o) { const x = Object.assign({}, o); delete x.p; GONDERILEN.push(x); } } catch (_) {}
    if (durum.ag === 'kapali') return route.abort('internetdisconnected');
    const r = await W.default.fetch(new Request(SUNUCU, { method: 'POST', body: govde, headers: { 'content-type': 'text/plain', 'cf-connecting-ip': '198.51.100.' + (istekler.length % 200) } }), { DB: d1.env }, {}, Date.now());
    await route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers), body: await r.text() });
  });
  // GERÇEK sunucu: testte asla gerçekten gitmez; yakalanır ve kaydedilir
  await p.route(GERCEK_URL + '**', async route => { GERCEK.push({ url: route.request().url(), govde: route.request().postData() }); await route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, body: '{"ok":1}' }); });
  await p.clock.setFixedTime(new Date(zaman));
  await p.addInitScript(S => { if (S && !localStorage.getItem('doz-defteri')) localStorage.setItem('doz-defteri', JSON.stringify(S)); }, S || null);
  await p.addInitScript(sahte, { izin, ios, abone, ref, magaza, ortam });
  await p.goto(URL_); await p.waitForSelector('#view', { state: 'attached' });
  await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(1500);
  return { p, ctx, hatalar, istekler, durum };
}
const kuyruk = p => p.evaluate(() => JSON.parse(localStorage.getItem('hf-say-q') || '[]'));
const olaylar = async p => (await kuyruk(p)).map(x => x.o);
const gizle = p => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
const goster = p => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
const TUM = [], GONDERILEN = [], GERCEK = [];
const GERCEK_URL = 'https://hafif-sayac.ub-ugurbektas.workers.dev/';   // bütün testlerde kuyruğa giren olaylar: sonda tek tek izin listesine göre denetlenir
const topla = async p => { for (const o of await olaylar(p)) TUM.push(o); };

(async () => {
  W = await import(path.join(ROOT, 'sunucu/sayac/src/index.js')); IZ = await import(path.join(ROOT, 'sunucu/sayac/src/izinler.js'));
  d1.env = d1();
  const b = await chromium.launch();

  // 1) Yeni kurulum: kurulum_basladi → hatırlatıcı adımı → kurulum_bitti; ilk açılış; uygulama arka plana geçince gönderim
  { d1.env = d1(); GONDERILEN.length = 0; const { p, ctx, hatalar, istekler } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt' });
    await p.waitForSelector('#onb'); await p.check('#obTos'); await p.click('[data-ob="next"]');
    await p.click('[data-ob-uses="1"]'); await p.click('[data-ob="next"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.fill('#obGoal', '82'); await p.click('[data-ob="next"]');
    await p.click('[data-ob="remon"]'); await p.waitForTimeout(500); await p.click('[data-ob="finish"]'); await p.waitForTimeout(1500);
    await p.evaluate(() => { const c = document.querySelector('#cOk'); if (c) c.click(); }); await p.waitForTimeout(300);
    const O = [...GONDERILEN, ...await olaylar(p)]; await topla(p);
    const e = O.map(x => x.e);
    ok('kurulum_basladi, hatirlatici_adimi (acildi), kurulum_bitti (igne evet, hedef var, yedekten hayir)', e.includes('kurulum_basladi') && O.some(x => x.e === 'hatirlatici_adimi' && x.sonuc === 'acildi') && O.some(x => x.e === 'kurulum_bitti' && x.igne === 'evet' && x.hedef === 'var' && x.yedekten === 'hayir'), O);
    ok('ortak alanlar: v=2.0.20, g=0, h=2026-W50 (8 Ara 2026); platform ve zaman damgası kuyrukta değil', O.every(x => x.v === '2.0.20' && x.g === 0 && x.h === '2026-W50' && !('p' in x) && !('t' in x)), O[0]);
    ok('kurulumdaki ilk tartı ayrıca "kayit" sayılmıyor (kurulum_bitti yeter)', !O.some(x => x.e === 'kayit'));
    ok('kurulum_basladi açılışta hemen gönderildi (sunucuda)', sunucuSatir().some(x => x.olay === 'kurulum_basladi'), sunucuSatir());
    for (const o of GONDERILEN) TUM.push(o);
    await gizle(p); await p.waitForTimeout(500);
    ok('arka plana geçince tek istekle gönderildi, kuyruk boşaldı', istekler.length >= 1 && (await kuyruk(p)).length === 0, { istek: istekler.length, k: (await kuyruk(p)).length });
    const S = sunucuSatir();
    ok('sunucu sayaçlara yazdı: p=test (test derlemesi), gün kovası ve hafta', S.length >= 3 && S.every(x => x.p === 'test' && x.g === '0' && x.h === '2026-W50'), S);
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt' });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.click('[data-ob="next"]'); await p.click('[data-ob="next"]'); await p.waitForTimeout(300);
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(800); const O = await olaylar(p); await topla(p);
    ok('"Şimdi değil" → simdi_degil; iğnesiz ve hedefsiz → igne hayir, hedef yok', O.some(x => x.e === 'hatirlatici_adimi' && x.sonuc === 'simdi_degil') && O.some(x => x.e === 'kurulum_bitti' && x.igne === 'hayir' && x.hedef === 'yok'), O); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt' }); await p.evaluate(() => { window.__izinCevap = 'denied'; });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.click('[data-ob="next"]'); await p.click('[data-ob="remon"]'); await p.waitForTimeout(600); const O = await olaylar(p); await topla(p);
    ok('izin verilmezse → reddedildi', O.some(x => x.e === 'hatirlatici_adimi' && x.sonuc === 'reddedildi'), O); await ctx.close(); }

  // 2) Kayıtlar: yalnızca tür; geçmiş gün işareti; değer yok
  { d1.env = d1(); const S = hesap(gun(T0, -20)); const { p, ctx, hatalar } = await ac(b, { zaman: T0 + 'T20:00:00', S });
    await p.evaluate(() => localStorage.removeItem('hf-say-q'));
    await p.click('[data-bk="w"]'); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(400);
    await p.click('[data-bk="p"]'); await p.waitForTimeout(300); await p.fill('#p-in', '30'); await p.evaluate(() => document.querySelector('#pForm button').click()); await p.waitForTimeout(400);
    await p.click('[data-gun="-1"]'); await p.waitForTimeout(300);
    await p.evaluate(() => window.__hf.openSheet('weight')); await p.waitForTimeout(300); await p.fill('#w-kg', '95,2'); await p.evaluate(() => document.querySelector('#fW [type="submit"]').click()); await p.waitForTimeout(500);
    await p.evaluate(() => { window.__hf.setSel(null); window.__hf.closeSheet(); window.__hf.openSheet('shot'); }); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('#fS [type="submit"]').click()); await p.waitForTimeout(1500);
    await p.evaluate(() => { const c = document.querySelector('#celeb'); if (c) c.remove(); window.__hf.closeSheet(); window.__hf.setTab('besin'); window.__hf.render(); });
    const sb = await p.$('[data-supp]'); if (sb) { await sb.click(); await p.waitForTimeout(300); }
    const meal = await p.$('[data-meal]'); if (meal) { await meal.click(); await p.waitForTimeout(400); }
    // diğer türler: aynı merkezî karşılaştırmadan geçer (ekranları kaydedince save() çağrılır)
    await p.evaluate(d => { const S = window.__hf.S; S.meas = [...(S.meas || []), { id: 'm1', date: d, bel: 96.5 }]; S.sides = { [d]: { bulanti: 2 } }; S.app = { [d]: { i: 3 } }; S.notes = { [d]: 'kişisel not metni' }; S.ex = { [d]: { m: null } }; S.photos = [{ id: 'ph1', date: d, on: 'x' }]; window.__hf.save(); }, T0);
    // Health Connect'ten gelen tartı sayılmaz
    await p.evaluate(d => { const S = window.__hf.S; S.weights.push({ id: 'hc1', date: d, kg: 94, t: 9, src: 'hc' }); window.__hf.save(); }, T0);
    const O = (await olaylar(p)).filter(x => x.e === 'kayit'); await topla(p);
    const k = t => O.filter(x => x.tur === t);
    ok('su (bugün) → kayit su gecmis=hayir', k('su').length === 1 && k('su')[0].gecmis === 'hayir', O);
    ok('protein → kayit protein', k('protein').length === 1);
    ok('dün seçiliyken tartı → kayit kilo gecmis=evet', k('kilo').length === 1 && k('kilo')[0].gecmis === 'evet', k('kilo'));
    ok('iğne → kayit igne', k('igne').length === 1);
    ok('takviye işaretleme → kayit takviye', k('takviye').length === 1, O.map(x => x.tur));
    ok('Ne yesem? öğünü → kayit ogun', !meal || k('ogun').length === 1, O.map(x => x.tur));
    ok('ölçü, yan etki, iştah, not, egzersiz, fotoğraf → birer kayit', ['olcu', 'yan_etki', 'istah', 'not', 'egzersiz', 'foto'].every(t => k(t).length === 1), O.map(x => x.tur));
    ok('Health Connect tartısı sayılmadı', k('kilo').length === 1);
    const ham = JSON.stringify(await kuyruk(p));
    ok('kuyrukta hiçbir değer yok (95,2 · 30 g · 96,5 · not metni · şiddet)', !/95[.,]2|"30"|96[.,]5|kişisel|bulanti|"i":3/.test(ham), ham.slice(0, 200));
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 3) Açılış günde bir kez
  { const S = hesap(gun(T0, -40)); const { p, ctx } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' });
    await goster(p); await goster(p); await p.reload(); await p.waitForSelector('#view', { state: 'attached' }); await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(1200); await goster(p);
    const a1 = (await olaylar(p)).filter(x => x.e === 'acilis');
    ok('aynı gün birden çok açılış → 1 acilis; g=31-60 kovası', a1.length === 1 && a1[0].g === '31-60', a1);
    await p.clock.setFixedTime(new Date(gun(T0, 1) + 'T09:00:00')); await goster(p); await p.waitForTimeout(300);
    ok('ertesi gün → ikinci acilis', (await olaylar(p)).filter(x => x.e === 'acilis').length === 2);
    await topla(p); await ctx.close(); }

  // 4) Ağ hatası: kuyruk korunur; 7 günden eski olay düşer; en fazla 200
  { d1.env = d1(); const S = hesap(gun(T0, -10)); const { p, ctx, istekler, durum } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' });
    const n0 = (await kuyruk(p)).length; await gizle(p); await p.waitForTimeout(400);
    ok('ağ yokken gönderim denendi ama kuyruk korundu', istekler.length >= 1 && (await kuyruk(p)).length === n0 && n0 >= 1, { istek: istekler.length, n0 });
    await p.evaluate(() => { const q = JSON.parse(localStorage.getItem('hf-say-q')); q.unshift({ k: 'eski', t: Date.now() - 8 * 864e5, o: { e: 'acilis', v: '2.0.19', g: 2, h: '2026-W49' } }); localStorage.setItem('hf-say-q', JSON.stringify(q)); });
    await gizle(p); await p.waitForTimeout(300);
    ok('7 günden eski olay kuyruktan düştü', !(await kuyruk(p)).some(x => x.k === 'eski'));
    durum.ag = 'acik'; await goster(p); await p.waitForTimeout(600);
    ok('ağ gelince gönderildi, kuyruk boş, sunucuda acilis var', (await kuyruk(p)).length === 0 && sunucuSatir().some(x => x.olay === 'acilis'), sunucuSatir());
    durum.ag = 'kapali'; await p.evaluate(() => { for (let i = 0; i < 230; i++) window.__hf.openPaywall('kilit'); });
    ok('kuyruk en fazla 200 olay tutuyor', (await kuyruk(p)).length === 200);
    // sunucu reddederse (400) o parti tekrar denenmez
    await p.evaluate(() => localStorage.setItem('hf-say-q', JSON.stringify([{ k: 'b', t: Date.now(), o: { e: 'acilis', v: '2.0.19', g: 2, h: '2026-W49', kg: 90 } }])));
    durum.ag = 'acik'; await gizle(p); await p.waitForTimeout(400);
    ok('sunucu 400 verdi (izinsiz alan) → parti atıldı, tekrar denenmiyor', (await kuyruk(p)).length === 0);
    await ctx.close(); }

  // 5) Ayar kapalıyken hiçbir şey gönderilmez, kuyruk silinir
  { d1.env = d1(); const S = hesap(gun(T0, -10)); const { p, ctx, istekler } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' });
    ok('açılışta kuyrukta olay var', (await kuyruk(p)).length >= 1);
    await p.evaluate(() => { window.__hf.closeSheet(); window.__hf.setTab('ayar'); window.__hf.render(); });
    const ay = await p.evaluate(() => ({ var: !!document.querySelector('#a-say'), acik: document.querySelector('#a-say').checked, metin: document.querySelector('#sayGrp').innerText }));
    ok('Ayarlar → Gizlilik: "Anonim kullanım istatistiği" açık; alt metin ve "Neleri sayıyoruz?"', ay.var && ay.acik && ay.metin.includes('kilo, doz gibi sağlık verilerin ve kimliğin asla gönderilmez') && ay.metin.includes('Neleri sayıyoruz?'), ay.metin.slice(0, 200));
    await p.click('#a-say'); await p.waitForTimeout(200); const n0 = istekler.length;
    ok('kapatınca kuyruk silindi', (await kuyruk(p)).length === 0);
    await p.click('.tab[data-tab="ozet"]'); await p.click('[data-bk="w"]'); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(300);
    await p.evaluate(() => window.__hf.openPaywall('kilit')); await gizle(p); await goster(p); await p.waitForTimeout(400);
    ok('kapalıyken yeni olay kuyruğa girmiyor ve hiçbir istek atılmıyor', (await kuyruk(p)).length === 0 && istekler.length === n0, { k: (await kuyruk(p)).length, istek: istekler.length - n0 });
    await p.evaluate(() => { const x = document.querySelector('#paywall'); if (x) x.remove(); window.__hf.setTab('ayar'); window.__hf.render(); }); await p.click('#a-say'); await p.waitForTimeout(200);
    await p.evaluate(() => window.__hf.openPaywall('kilit')); ok('yeniden açınca sayım sürüyor', (await olaylar(p)).some(x => x.e === 'odeme_ekrani'));
    await topla(p); await ctx.close(); }

  // 6) Ödeme ekranı kaynağı, satın alma sonucu, deneme bitti, bildirime dokunma, rozet, değerlendirme
  { d1.env = d1(); const S = hesap(gun(T0, -10)); const { p, ctx } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' });
    await p.evaluate(() => localStorage.removeItem('hf-say-q'));
    for (const s of ['trialSoon', 'trialEnd', 'kilit', 'pdf', 'foto', 'bf', 'widget']) await p.evaluate(s => window.__hf.openPaywall(s), s);
    const K = (await olaylar(p)).filter(x => x.e === 'odeme_ekrani').map(x => x.kaynak);
    ok('odeme_ekrani kaynakları: trialSoon, trialEnd, kilit×3, bant, diger', JSON.stringify(K) === JSON.stringify(['trialSoon', 'trialEnd', 'kilit', 'kilit', 'kilit', 'bant', 'diger']), K);
    for (const [plan, sip] of [['aylik', undefined], ['uc-aylik', 'iptal'], ['yillik', 'hata']]) {
      await p.evaluate(([pl, sp]) => { window.__siparis = sp; window.__hf.openPaywall('kilit'); const b = document.querySelector(`[data-pw="${pl}"]`); if (b) b.click(); }, [plan, sip]); await p.waitForTimeout(150);
      await p.click('#pwBuy'); await p.waitForTimeout(300); }
    const SA = (await olaylar(p)).filter(x => x.e === 'satin_alma').map(x => x.plan + ':' + x.sonuc);
    ok('satin_alma: aylik basarili, uc_aylik iptal, yillik hata', JSON.stringify(SA) === JSON.stringify(['aylik:basarili', 'uc_aylik:iptal', 'yillik:hata']), SA);
    const TK = (await olaylar(p)).filter(x => x.e === 'satin_alma').map(x => x.teklif);
    ok('satin_alma teklif alanı: denemesiz satın almada "yok"', TK.length === 3 && TK.every(x => x === 'yok'), TK);
    await p.evaluate(() => { window.__siparis = undefined; window.__denemeTeklif = true; window.__hf.openPaywall('kilit'); const b = document.querySelector('[data-pw="yillik"]'); if (b) b.click(); }); await p.waitForTimeout(150);
    await p.click('#pwBuy'); await p.waitForTimeout(300); await p.evaluate(() => { window.__denemeTeklif = false; });
    const DN = (await olaylar(p)).filter(x => x.e === 'deneme_basladi' || (x.e === 'satin_alma' && x.teklif === 'deneme'));
    ok('deneme teklifiyle yıllık: satin_alma teklif=deneme ve deneme_basladi plan=yillik', DN.some(x => x.e === 'satin_alma' && x.plan === 'yillik' && x.sonuc === 'basarili') && DN.some(x => x.e === 'deneme_basladi' && x.plan === 'yillik'), DN);
    await p.evaluate(() => { const x = document.querySelector('#paywall'); if (x) x.remove(); });
    for (const [id, tip] of [[8006, ''], [8100, ''], [1000, 'IGNE'], [2004, 'SUPP'], [3001, 'SU'], [4002, 'PROT'], [5003, 'TARTI'], [5300, ''], [6000, 'YEDEK'], [7000, 'BILGI'], [9951, ''], [9123, 'SU']])
      await p.evaluate(([id, tip]) => window.__listeners.localNotificationActionPerformed({ actionId: 'tap', notification: { id, actionTypeId: tip, extra: {} } }), [id, tip]);
    await p.evaluate(() => window.__listeners.localNotificationActionPerformed({ actionId: 'tamam', notification: { id: 7000, extra: {} } }));
    const G = (await olaylar(p)).filter(x => x.e === 'bildirim_dokunus').map(x => x.grup);
    ok('bildirim_dokunus grupları (ertelenmiş kopya türünden; "Tamam" düğmesi sayılmaz)', JSON.stringify(G) === JSON.stringify(['ilk_hafta_6', 'donus', 'igne', 'takviye', 'su', 'protein', 'tarti', 'haftalik', 'yedek', 'kalem', 'bf', 'su']), G);
    await p.evaluate(() => { document.querySelectorAll('#paywall').forEach(x => x.remove()); window.__hf.closeSheet(); });
    for (const m of [{ id: 'erad', kind: 'er', done: '2026-12-08', cel: 'x' }, { id: 'pr7', kind: 'pr', n: 7, done: '2026-12-08' }, { id: 'goal', goal: 1, done: '2026-12-08' }, { id: 'd1', drop: 1, kg: 95, done: '2026-12-08' }])
      await p.evaluate(m => { window.__hf.showCelebration(m); const c = document.querySelector('#celeb'); if (c) c.remove(); }, m);
    const RZ = (await olaylar(p)).filter(x => x.e === 'rozet').map(x => x.tur);
    ok('rozet türleri: erken, seri, hedef, kilo (değer yok)', JSON.stringify(RZ) === JSON.stringify(['erken', 'seri', 'hedef', 'kilo']), RZ);
    await p.evaluate(() => window.__hf.askReview('pdf')); await p.evaluate(() => window.__hf.askReview('rozet'));
    await p.evaluate(() => { window.__hf.setTab('ayar'); window.__hf.render(); document.querySelector('[data-rateapp]').click(); });
    const DG = (await olaylar(p)).filter(x => x.e === 'degerlendirme');
    ok('degerlendirme: pencere istenince tetik=pdf yer=otomatik; 60 gün kuralı ikinciyi engelliyor; Ayarlar → yer=ayarlar', DG.length === 2 && DG[0].tetik === 'pdf' && DG[0].yer === 'otomatik' && DG[1].yer === 'ayarlar' && !('tetik' in DG[1]), DG);
    await topla(p); await ctx.close(); }
  { const S = hesap(gun(T0, -10)); S.profile.trialEndSeen = null; const { p, ctx } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' }); await p.waitForTimeout(800);
    ok('deneme süresi bitmiş kullanıcının ilk açılışı → deneme_bitti', (await olaylar(p)).filter(x => x.e === 'deneme_bitti').length === 1); await topla(p); await ctx.close(); }

  // 7) Özellikler ve İlk hafta görev kartı
  { const S = hesap(T0, { weights: [{ id: 'w1', date: T0, kg: 96, t: 1 }] }); S.profile.ilkHafta = null; S.profile.rem = { on: false };
    const { p, ctx } = await ac(b, { zaman: gun(T0, 2) + 'T10:00:00', S, ag: 'kapali' });
    let M = (await olaylar(p)).filter(x => x.e === 'ilk_hafta').map(x => x.madde);
    ok('İlk hafta: kart görününce tamamlanmış madde sayılır (tarti)', JSON.stringify(M) === '["tarti"]', M);
    await p.click('[data-bk="w"]'); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(500);
    M = (await olaylar(p)).filter(x => x.e === 'ilk_hafta').map(x => x.madde);
    ok('su eklenince madde "su" bir kez', JSON.stringify(M) === '["tarti","su"]', M);
    await p.click('[data-ihx]'); await p.waitForTimeout(200);
    ok('× ile gizlenince "gizlendi"', (await olaylar(p)).some(x => x.e === 'ilk_hafta' && x.madde === 'gizlendi'));
    await p.click('[data-gun="-1"]'); await p.waitForTimeout(200); await p.click('[data-gun="-1"]'); await p.click('.bkdon').catch(() => {});
    await p.evaluate(() => { window.__hf.setTab('kilo'); window.__hf.render(); }); await p.waitForTimeout(200);
    const kb = await p.$('[data-krange="3a"]'); if (kb) await kb.click();
    await p.evaluate(() => { window.__hf.setTab('ayar'); window.__hf.render(); }); await p.click('[data-theme-set="dark"]'); await p.waitForTimeout(200);
    const F = (await olaylar(p)).filter(x => x.e === 'ozellik').map(x => x.ad);
    ok('ozellik: gun_secici (oturumda bir kez), grafik_araligi, tema', F.filter(x => x === 'gun_secici').length === 1 && F.includes('grafik_araligi') && F.includes('tema'), F);
    await topla(p); await ctx.close(); }
  { const S = hesap(T0, { weights: [{ id: 'w1', date: T0, kg: 96, t: 1 }], shots: [{ id: 's1', date: T0, time: '09:00', dose: '5' }], daily: { [T0]: { p: 0, w: 250, log: [] } } }); S.profile.ilkHafta = null; S.profile.rem = { on: true }; S.profile.widgetVar = T0; S.profile.noCelebrate = false;
    const { p, ctx } = await ac(b, { zaman: gun(T0, 1) + 'T10:00:00', S, ag: 'kapali' }); await p.waitForTimeout(500);
    const M = (await olaylar(p)).filter(x => x.e === 'ilk_hafta').map(x => x.madde);
    ok('5/5 → "tamam" bir kez (maddeler kart görünmeden tamamlandıysa yalnızca "tamam")', M.filter(x => x === 'tamam').length === 1, M); await topla(p); await ctx.close(); }

  // 8) Yedekten geri yükleme sayılmaz (yalnızca "yedek_yukle")
  { const S = hesap(gun(T0, -10)); const { p, ctx } = await ac(b, { zaman: T0 + 'T09:00:00', S, ag: 'kapali' }); await p.evaluate(() => localStorage.removeItem('hf-say-q'));
    await p.evaluate(d => { const y = JSON.parse(JSON.stringify(window.__hf.S)); for (let i = 0; i < 30; i++) y.weights.push({ id: 'y' + i, date: d, kg: 90, t: i }); y.daily[d] = { p: 50, w: 900, log: [[1, 'w', 900]] }; window.__hf.pendingRestore = y; return window.__hf.doRestore(); }, gun(T0, -3));
    await p.waitForTimeout(400); const O = await olaylar(p);
    ok('yedekten geri yükleme: 30 tartı "kayit" sayılmadı, yalnızca ozellik yedek_yukle', !O.some(x => x.e === 'kayit') && O.some(x => x.e === 'ozellik' && x.ad === 'yedek_yukle'), O); await topla(p); await ctx.close(); }

  // 9) Eski kullanıcıya bilgi kartı (bir kez; × ya da 3 farklı gün; güvenlik ve kalem önce)
  { const S = hesap(gun(T0, -40)); delete S.profile.sayimNotu; S.profile.rem = { on: false }; delete S.profile.remHide;
    const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S, ag: 'kapali' });
    const kart = async () => p.evaluate(() => { const c = document.querySelector('.sayk'); return c ? c.innerText : null; });
    const k1 = await kart();
    ok('eski kullanıcı: Özet yuvasında bilgi kartı ("Hatırlatıcıları aç"tan önce)', k1 && k1.includes('Anonim kullanım istatistiği') && k1.includes("Ayarlar'dan kapatabilirsin") && !(await p.$('.remcta:not(.sayk)')), k1);
    await p.click('[data-sayayar]'); await p.waitForTimeout(400);
    ok('"Ayarlar\'dan kapatabilirsin" doğrudan ilgili ayara gidiyor', await p.evaluate(() => window.__hf.tab === 'ayar' && !!document.querySelector('#a-say') && document.querySelector('#sayGrp').classList.contains('vurgu')));
    await p.evaluate(() => { window.__hf.setTab('ozet'); window.__hf.render(); });
    for (const n of [1, 2]) { await p.clock.setFixedTime(new Date(gun(T0, n) + 'T10:00:00')); await p.evaluate(() => window.__hf.render()); }
    ok('3 farklı günde görüldü', !!(await kart()));
    await p.clock.setFixedTime(new Date(gun(T0, 3) + 'T10:00:00')); await p.evaluate(() => window.__hf.render());
    ok('4. gün artık çıkmıyor', !(await kart()));
    await ctx.close(); }
  { const S = hesap(gun(T0, -40)); delete S.profile.sayimNotu; const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S, ag: 'kapali' });
    await p.click('.sayk [data-sayx]'); await p.waitForTimeout(200); await p.evaluate(() => window.__hf.render());
    ok('× ile kapanınca bir daha çıkmıyor', !(await p.$('.sayk'))); await ctx.close(); }
  { const S = hesap(gun(T0, -40)); delete S.profile.sayimNotu; S.sides = { [T0]: { bulanti: 3 }, [gun(T0, -1)]: { bulanti: 3 } };
    const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S, ag: 'kapali' });
    ok('güvenlik kartı bilgi kartından önce', !(await p.$('.sayk')) && (await p.textContent('#view')).includes('Doktoruna')); await ctx.close(); }
  { const S = hesap(gun(T0, -40)); delete S.profile.sayimNotu; S.profile.sayim = false; const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S, ag: 'kapali' });
    ok('sayımı zaten kapatmış kullanıcıya kart çıkmıyor', !(await p.$('.sayk'))); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'granted' });
    const not = await p.evaluate(() => document.querySelector('.obpriv') && document.querySelector('.obpriv').innerText);
    ok('kurulum 1. ekran gizlilik notu: "Hesap yok · sağlık verilerin yalnızca bu cihazda"', (not || '').includes('Hesap yok · sağlık verilerin yalnızca bu cihazda'), not);
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]'); await p.fill('#obKg', '96'); await p.click('[data-ob="next"]');
    if (await p.$('[data-ob="remon"]')) { await p.click('[data-ob="remon"]'); await p.waitForTimeout(400); }
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(800); await p.evaluate(() => { const c = document.querySelector('#celeb'); if (c) c.remove(); window.__hf.render(); });
    ok('yeni kurulumda bilgi kartı çıkmıyor (notu kurulumda gördü)', !(await p.$('.sayk'))); await ctx.close(); }

  // 9b) Ayarlar → "Bizi Instagram'da takip et" (2.0.19 EK 2)
  for (const ios of [false, true]) { const { p, ctx, hatalar } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -5)), ios, ag: 'kapali' });
    await p.evaluate(() => { localStorage.removeItem('hf-say-q'); window.__hf.setTab('ayar'); window.__hf.render(); });
    const satir = await p.evaluate(() => { const r = document.querySelector('[data-rateapp]'), i = document.querySelector('[data-instagram]'); return { sonraki: r && r.nextElementSibling === i, metin: i && i.innerText.replace(/\s+/g, ' ').trim(), cizgi: i && getComputedStyle(i).borderTopWidth }; });
    ok(`${ios ? 'iPhone' : 'Android'}: "Bizi Instagram'da takip et · @hafifapp" satırı "Hafif'i değerlendir"in hemen altında`, satir.sonraki && satir.metin.startsWith("Bizi Instagram'da takip et") && satir.metin.includes('@hafifapp') && satir.cizgi === '1px', satir);
    await p.click('[data-instagram]'); await p.waitForTimeout(200);
    const ac2 = await p.evaluate(() => window.__acilan), O = await olaylar(p);
    ok(`${ios ? 'iPhone' : 'Android'}: dokununca https://www.instagram.com/hafifapp/ sisteme açtırılıyor (yüklüyse Instagram uygulaması)`, JSON.stringify(ac2) === '["https://www.instagram.com/hafifapp/"]', ac2);
    ok(`${ios ? 'iPhone' : 'Android'}: sayım ozellik ad=instagram (değerlendirme sayılmıyor)`, O.filter(x => x.e === 'ozellik' && x.ad === 'instagram').length === 1 && !O.some(x => x.e === 'degerlendirme'), O);
    await topla(p); ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 9c) Kurulum kaynağı (Android Play referrer → sınıflandırılmış değer)
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -5)), ag: 'kapali' });
    const ornek = [['utm_source=instagram&utm_medium=link', 'instagram'], ['utm_source=uretici-3&utm_medium=link', 'uretici-3'], ['utm_source=INSTAGRAM-IOS', 'instagram-ios'],
      ['gclid=Cj0KCQiA_abc123&utm_source=google-play', 'google_ads'], ['utm_source=google-play&utm_medium=cpc', 'google_ads'], ['gbraid=0AAAA', 'google_ads'],
      ['utm_source=google-play&utm_medium=organic', 'organik'], ['', 'organik'], ['utm_source=(not%20set)&utm_medium=(not%20set)', 'organik'],
      ['utm_source=facebook&utm_medium=social', 'diger'], ['rastgele metin', 'diger'], ['utm_source=uretici-11', 'diger'],
      ['utm_source=google-arama&utm_medium=indir&utm_campaign=lansman', 'google-arama']];
    const sonuc = await p.evaluate(L => L.map(([r]) => window.__hf.sayKaynakSinif(r)), ornek);
    const yanlis = ornek.filter((x, i) => sonuc[i] !== x[1]).map((x, i) => [x[0], sonuc[ornek.indexOf(x)]]);
    ok(`kurulum kaynağı sınıflandırması: ${ornek.length} örnek (Instagram, üretici, Google Ads/gclid, Google arama sayfası, organik, diğer)`, !yanlis.length, yanlis); await ctx.close(); }
  for (const [ref, bek] of [['utm_source=instagram&utm_medium=link', 'instagram'], ['gclid=Cj0KCQiA_GIZLI123&utm_source=google-play&utm_medium=cpc', 'google_ads'], [undefined, null]]) {
    GONDERILEN.length = 0; const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'granted', ref, ag: 'kapali' });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]'); await p.fill('#obKg', '96'); await p.click('[data-ob="next"]');
    if (await p.$('[data-ob="remon"]')) { await p.click('[data-ob="remon"]'); await p.waitForTimeout(400); }
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(600);
    const O = await olaylar(p), kb = O.find(x => x.e === 'kurulum_bitti'), ham = JSON.stringify(await kuyruk(p)) + JSON.stringify(await p.evaluate(() => ({ ...localStorage })));
    ok(`kurulum_bitti.kaynak = ${bek || '(yok: referrer okunamadı)'}; referrer yalnızca bir kez okundu`, kb && (bek ? kb.kaynak === bek : !('kaynak' in kb)) && (await p.evaluate(() => window.__refOkundu)) === 1, kb);
    ok('ham referrer, gclid ve utm metni telefonda da kuyrukta da yok', !/gclid|GIZLI123|utm_source|utm_medium|Cj0KCQ/.test(ham));
    await topla(p); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', ios: true, ref: 'utm_source=instagram', ag: 'kapali' }); await p.waitForTimeout(300);
    ok('iPhone\'da kurulum kaynağı okunmuyor (Apple Campaigns raporu kullanılır)', !(await p.evaluate(() => window.__refOkundu))); await ctx.close(); }
  { const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'); const m = /const SAY_KAYNAK=(\[[^\]]*\])/.exec(h);
    ok('uygulamadaki kaynak listesi sunucudakiyle aynı', m && JSON.stringify(JSON.parse(m[1])) === JSON.stringify(IZ.KAYNAKLAR), m && m[1]); }

  // 10) Mağaza derlemesi gerçek adrese, test ve belirsiz ortam hiçbir yere
  { const n0 = GERCEK.length; for (const [o, ad] of [[{ ortam: 'yok' }, 'eklentide ortam() yok'], [{ ortam: 'hata' }, 'ortam() hata verdi'], [{}, 'test derlemesi (debug)']]) {
      const { p, ctx } = await ac(b, Object.assign({ zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -5)), ag: 'kapali' }, o));
      await p.evaluate(() => { localStorage.removeItem('hf-sayac-url'); window.__hf.openPaywall('kilit'); }); await gizle(p); await p.waitForTimeout(400);
      ok(`${ad}: gerçek sunucuya istek yok`, GERCEK.length === n0, GERCEK.slice(n0)); await ctx.close(); } }
  for (const ios of [false, true]) { const n0 = GERCEK.length; const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -5)), ios, magaza: true });
    await p.evaluate(() => window.__hf.openPaywall('kilit')); await gizle(p); await p.waitForTimeout(500);
    const G = GERCEK.slice(n0), ol = G.flatMap(x => JSON.parse(x.govde).o);
    ok(`mağaza derlemesi (${ios ? 'iPhone' : 'Android'}): yalnızca https://hafif-sayac.ub-ugurbektas.workers.dev/v1/o adresine, p=${ios ? 'ios' : 'android'}; kuyruk boşaldı`,
      G.length >= 1 && G.every(x => x.url === GERCEK_URL + 'v1/o') && ol.length > 0 && ol.every(o => o.p === (ios ? 'ios' : 'android')) && (await kuyruk(p)).length === 0, { n: G.length, p: [...new Set(ol.map(o => o.p))] });
    await ctx.close(); }

  // 11) Bütün testlerde kuyruğa giren her olay sunucunun izin listesinden geçiyor; sayı yalnızca g (0–30)
  { const kotu = [], sayi = [];
    for (const o of TUM) { const r = IZ.dogrula(Object.assign({ p: 'test' }, o)); if (typeof r === 'string') kotu.push([r, o]); for (const [k, v] of Object.entries(o)) if (typeof v === 'number' && k !== 'g') sayi.push([k, o]); }
    ok(`izin listesi denetimi: ${TUM.length} olayın hepsi geçerli`, TUM.length > 50 && !kotu.length, kotu.slice(0, 3));
    ok('g dışında hiçbir alanda sayı yok; serbest metin yok (her değer listeden)', !sayi.length, sayi.slice(0, 3));
    const turler = new Set(TUM.map(o => o.e)); const eksik = Object.keys(IZ.OLAYLAR).filter(e => !turler.has(e));
    ok('her olay türü testte en az bir kez üretildi', !eksik.length, eksik); }
  // uygulamadaki olay adları sunucu listesinde
  { const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'); const adlar = [...new Set([...h.matchAll(/say\("([a-z_]+)"/g)].map(m => m[1]))];
    const yok = adlar.filter(a => !IZ.OLAYLAR[a]); ok('uygulama koddaki her say("…") olayı sunucu listesinde: ' + adlar.length, !yok.length, yok);
    ok('kodda sayım için fetch dışında ağ/SDK yok (analytics, firebase, gtag, sendBeacon)', !/firebase|gtag\(|googletagmanager|analytics\.js|sendBeacon|mixpanel|amplitude/i.test(h)); }

  await b.close();
  console.log(`\n${gecen} geçti, ${kalan} kaldı`);
  process.exit(kalan ? 1 : 0);
})();
