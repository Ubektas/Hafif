// Barkod (Plus): tarama (sahte eklenti), Open Food Facts yanıtı (sahte), porsiyon, elle değer, kilit, son taranan, İngilizce.
// Çalıştırma: node tests/barkod.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = '/home/user/Hafif', KOPYA = path.join(os.tmpdir(), 'hafif-ekran.html'), URL_ = 'file://' + KOPYA; fs.cpSync(path.join(ROOT,'www/img'), path.join(os.tmpdir(),'img'), {recursive:true});
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,save,closeSheet,openSheet,openPaywall,remSchedule,finishOnboard,obGo,renderOnb,obCollect,trialLeft,tx,birim,get I18(){return I18},get OB(){return OB},set OB(v){OB=v},get S(){return S},setTab(t){tab=t},get tab(){return tab}};\n' + h.slice(son)); }

let gecen = 0, kalan = 0;
const ok = (ad, k, d) => { k ? gecen++ : kalan++; console.log(k ? '✓' : '✗', ad, !k && d !== undefined ? '→ ' + JSON.stringify(d).slice(0, 400) : ''); };
const T0 = '2026-12-08';   // Salı

function sahte({ deneme, ios, gbp }) {
  window.__bf = { review: 0 }; const pend = new Map(); window.__pend = pend;
  const LN = { registerActionTypes: async () => ({}), checkPermissions: async () => ({ display: 'granted' }), requestPermissions: async () => ({ display: 'granted' }), addListener() { return { remove() {} }; },
    getPending: async () => ({ notifications: [...pend.values()] }), schedule: async ({ notifications }) => { notifications.forEach(n => pend.set(+n.id, n)); return {}; },
    cancel: async ({ notifications }) => { notifications.forEach(n => pend.delete(+n.id)); } };
  window.__acilan = []; window.open = u => { window.__acilan.push(u); return null; };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => ios ? 'ios' : 'android',
    Plugins: { LocalNotifications: LN, InAppReview: { requestReview: async () => { window.__bf.review++; } }, App: { getLaunchUrl: async () => ({}), exitApp() {}, addListener() { return { remove() {} }; } },
      HafifWidget: { refresh: async () => {}, ortam: async () => ({ debug: false }), kaynak: async () => { throw new Error('yok'); }, count: async () => ({ count: 0 }), pin: async () => ({ supported: false }) } },
    addListener: () => ({ remove() {} }) };
  const C = gbp ? '£' : '$', faz = (p, m, per) => ({ price: gbp ? p.replace('$7.99', '£6.99').replace('$39.99', '£34.99').replace('$19.99', '£17.99') : p, priceMicros: gbp ? { 7990000: 6990000, 39990000: 34990000, 19990000: 17990000 }[m] : m, currency: gbp ? 'GBP' : 'USD', billingPeriod: per, paymentMode: 'PayAsYouGo' });
  const offer = (id, ph) => ({ id, pricingPhases: ph, order: async () => { window.__siparis = id; } });
  const deneme7 = offer('hafif_plus@yillik@deneme3', [{ price: 'Free', priceMicros: 0, currency: 'USD', billingPeriod: 'P3D', paymentMode: 'FreeTrial' }, faz('$39.99', 39990000, 'P1Y')]);
  const urun = { id: 'hafif_plus', offers: [offer('hafif_plus@aylik', [faz('$7.99', 7990000, 'P1M')]), offer('hafif_plus@uc-aylik', [faz('$19.99', 19990000, 'P3M')]), offer('hafif_plus@yillik', [faz('$39.99', 39990000, 'P1Y')])].concat(deneme ? [deneme7] : []) };
  const z = { approved() { return z; }, verified() { return z; }, receiptUpdated() { return z; }, productUpdated() { return z; }, finished() { return z; } };
  window.CdvPurchase = { Platform: { GOOGLE_PLAY: 'g', APPLE_APPSTORE: 'a' }, ProductType: { PAID_SUBSCRIPTION: 's' }, ErrorCode: { PAYMENT_CANCELLED: 6777006 },
    store: { register() {}, when: () => z, initialize: async () => [], update: async () => {}, error() {}, get: id => { if (id === 'hafif_plus') return urun; const k = { hafif_plus_aylik: 'aylik', hafif_plus_uc_aylik: 'uc-aylik', hafif_plus_yillik: 'yillik' }[id]; return k ? { id, offers: urun.offers.filter(o => o.id === 'hafif_plus@' + k || o.id.startsWith('hafif_plus@' + k + '@')) } : null; }, owned: () => false, restorePurchases: async () => {} } };
  try { localStorage.setItem('hf-sayac-url', 'https://sayac.test/v1/o'); } catch (_) {}
}
const hesap = (o = {}) => ({ profile: Object.assign({ startWeight: 90, goalWeight: 80, heightCm: 170, intervalDays: 7, onboarded: true, disclaimer: '2026-12-01', since: '2026-12-01', proteinGoal: 110, waterGoal: 2500,
    noCelebrate: true, trialEndSeen: '2026-12-01', rem: { on: true, water: true, prot: true }, remHide: 1, ilkHafta: '2026-12-01', erkenMig: '2026-12-01', usesShots: true, sayimNotu: 1 }, o.profile || {}),
  weights: [{ id: 'w1', date: '2026-12-01', kg: 90, t: 1 }, { id: 'w2', date: '2026-12-07', kg: 88.5, t: 2 }], shots: [{ id: 's1', date: '2026-12-05', time: '09:00', dose: '2,5', site: null, note: null }],
  daily: { [T0]: { w: 750, p: 40, log: [] } }, steps: {} });

async function ac(b, { VP, locale, S, deneme = false, ios = false, zaman = T0 + 'T10:00:00' }) {
  const ctx = await b.newContext({ locale, viewport: VP, deviceScaleFactor: 2 }); const p = await ctx.newPage();
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  await p.route('https://sayac.test/**', r => r.fulfill({ status: 204, body: '' }));
  await p.route('https://hafif-sayac.ub-ugurbektas.workers.dev/**', r => r.fulfill({ status: 204, body: '' }));
  await p.clock.setFixedTime(new Date(zaman));
  await p.addInitScript(S => { if (S && !localStorage.getItem('doz-defteri') && (performance.getEntriesByType('navigation')[0] || {}).type !== 'reload') localStorage.setItem('doz-defteri', JSON.stringify(S)); }, S || null);
  await p.addInitScript(sahte, { deneme, ios, gbp: locale === 'en-GB' });
  await p.goto(URL_); await p.waitForSelector('#view', { state: 'attached' });
  await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(1200);
  return { p, ctx, hatalar };
}
const sekme = async (p, t) => { await p.evaluate(t => { window.__hf.closeSheet(); window.__hf.setTab(t); window.__hf.render(); }, t); await p.waitForTimeout(250); };
const gorunen = p => p.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const a = []; let n;
  while ((n = w.nextNode())) { const e = n.parentElement; if (!e || e.closest('[data-notr],script,style,[hidden]') || !e.getClientRects().length) continue; const s = n.nodeValue.trim(); if (s) a.push(s); } return a; });
const TR_HARF = /[çğışöüÇĞİŞÖÜ]/;
const GIT = process.argv[3] || (os.tmpdir() + '/'); // ekran görüntüleri
const OFF = { '8690000000017': { status: 1, product: { product_name: 'Süzme Yoğurt', product_name_en: 'Strained Yogurt', brands: 'Örnek Süt,Başka', nutriments: { proteins_100g: 8.4 }, serving_quantity: 150, product_quantity: 500, quantity: '500 g' } },
  '8690000000024': { status: 1, product: { product_name: 'Ayran', brands: 'X', nutriments: {}, quantity: '1 l' } } };
async function kur(b, o = {}) {
  const Sx = hesap(); Sx.daily = { [T0]: { w: 750, p: 40, log: [] } };
  const r = await ac(b, { VP: { width: o.w || 393, height: 852 }, locale: o.en ? 'en-US' : 'tr-TR', S: Sx, ios: !!o.ios, zaman: T0 + 'T13:00:00' });
  const { p } = r;
  await p.evaluate(({ plus, en, kod, hata }) => {
    try { localStorage.setItem('hf-plus', plus ? '1' : '0'); localStorage.setItem('hf-lang', en ? 'en' : 'tr'); } catch (_) {}
  }, o);
  await p.addInitScript(({ kod, hata, OFF, iptal, plus, en }) => {
    const P = window.Capacitor.Plugins; window.__off = []; window.CdvPurchase.store.owned = () => !!plus; /* mağaza Plus'ı doğrular ya da düşürür */
    try { localStorage.setItem('hf-plus', plus ? '1' : '0'); localStorage.setItem('hf-lang', en ? 'en' : 'tr'); } catch (_) {}
    P.BarcodeScanner = { isGoogleBarcodeScannerModuleAvailable: async () => ({ available: true }), installGoogleBarcodeScannerModule: async () => {},
      checkPermissions: async () => ({ camera: 'granted' }), requestPermissions: async () => ({ camera: 'granted' }),
      scan: async (op) => { window.__scanOp = op; if (iptal) throw new Error('scan canceled.'); return { barcodes: [{ rawValue: kod, format: 'EAN_13' }] }; } };
    P.CapacitorHttp = { get: async ({ url, headers }) => { window.__off.push({ url, headers }); if (hata) throw new Error('net'); const c = (url.match(/product\/(\d+)\.json/) || [])[1]; const j = OFF[c];
      return j ? { status: 200, data: j } : { status: 404, data: { status: 0 } }; } };
  }, { kod: o.kod, hata: o.hata, OFF, iptal: o.iptal, plus: o.plus, en: o.en });
  await p.reload(); await p.waitForSelector('#view', { state: 'attached' }); await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(1000);
  await sekme(p, 'besin'); await p.waitForTimeout(400);
  return r;
}
const tara = p => p.click('#pBar');
const gun = p => p.evaluate(T0 => window.__hf.S.daily[T0], T0);
(async () => { const b = await chromium.launch();
  // 1) bulunan ürün: tarama → porsiyon → ekle
  { const { p, ctx, hatalar } = await kur(b, { plus: true, kod: '8690000000017' });
    ok('protein kartında Barkod düğmesi', await p.isVisible('#pBar'));
    ok('Plus kullanıcıda ✦ işareti yok', !(await p.$('#pBar .bpl')));
    await tara(p); await p.waitForSelector('#uq-in', { timeout: 4000 });
    ok('tarama yalnızca ürün barkodu biçimleriyle', JSON.stringify(await p.evaluate(() => window.__scanOp.formats)) === JSON.stringify(['EAN_13', 'EAN_8', 'UPC_A', 'UPC_E']));
    const q = await p.evaluate(() => window.__off[0]); ok('Open Food Facts adresi ve yalnızca barkod', /world\.openfoodfacts\.org\/api\/v2\/product\/8690000000017\.json\?fields=/.test(q.url) && !/@/.test(JSON.stringify(q)), q);
    ok('ad ve marka', (await p.textContent('.uhd')).includes('Süzme Yoğurt') && (await p.textContent('.uhd')).includes('Örnek Süt'));
    ok('100 g değeri', (await p.textContent('.u100')).includes('8,4'));
    ok('varsayılan porsiyon 150 g', await p.inputValue('#uq-in') === '150');
    ok('150 g → 13 g', (await p.textContent('#uG')) === '13');
    await p.click('[data-uq="500"]'); ok('paketin tamamı 500 g → 42 g', (await p.textContent('#uG')) === '42');
    await p.fill('#uq-in', '200'); ok('elle 200 g → 17 g', (await p.textContent('#uG')) === '17');
    ok('Open Food Facts kaynağı yazıyor', (await p.textContent('.uoff')).includes('Open Food Facts'));
    await p.screenshot({ path: GIT + 'barkod-urun.png' });
    await p.click('#uAdd'); await p.waitForTimeout(500);
    const g = await gun(p); ok('kayıt: 17 g, b:kod', g.p === 57 && JSON.stringify(g.log.at(-1).slice(1)) === JSON.stringify(['p', 17, 'b:8690000000017']), g);
    const u = await p.evaluate(() => window.__hf.S.urun['8690000000017']); ok('ürün telefonda saklandı (son porsiyon)', u && u.p === 8.4 && u.son === 200, u);
    await p.click('#pListBtn'); await p.waitForTimeout(200); ok('Kayıtlar listesinde ürün adı', (await p.textContent('#pList')).includes('Süzme Yoğurt'));
    // ikinci kez: internete gitmeden
    await tara(p); await p.waitForSelector('#uq-in'); ok('ikinci tarama internete gitmez', (await p.evaluate(() => window.__off.length)) === 1);
    ok('son porsiyon hatırlanır', await p.inputValue('#uq-in') === '200'); await p.evaluate(() => window.__hf.closeSheet());
    // protein sayfası: son taranan
    await p.click('#pOpen'); await p.waitForSelector('.bson'); ok('Protein ekle: Son taranan', (await p.textContent('.bson')).includes('Süzme Yoğurt') && (await p.textContent('.bson')).includes('+17 g'));
    await p.screenshot({ path: GIT + 'barkod-sayfa.png' });
    await p.click('[data-urun]'); await p.waitForTimeout(400); ok('son taranandan tek dokunuşla eklenir', (await gun(p)).p === 74);
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  // 2) veritabanında yok → elle değer → hatırlanır
  { const { p, ctx, hatalar } = await kur(b, { plus: true, kod: '8690000000031' });
    await tara(p); await p.waitForSelector('#uElForm'); ok('bulunamadı mesajı', (await p.textContent('.umsg')).includes('veritabanında yok'));
    await p.fill('#ue-n', 'Ev yoğurdu'); await p.fill('#ue-p', '6,5'); await p.click('#uElForm button[type=submit]'); await p.waitForSelector('#uq-in');
    ok('elle değer kaydedildi', JSON.stringify(await p.evaluate(() => { const u = window.__hf.S.urun['8690000000031']; return [u.n, u.p, u.kay]; })) === '["Ev yoğurdu",6.5,"el"]');
    ok('100 g → 7 g (6,5 yuvarlanır)', (await p.textContent('#uG')) === '7');
    await p.click('#uDuz'); await p.waitForSelector('#uElForm'); ok('Değeri düzelt formu dolu', await p.inputValue('#ue-p') === '6,5'); await p.evaluate(() => window.__hf.closeSheet());
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  // 3) protein bilgisi yok (sıvı) ve internet yok
  { const { p, ctx } = await kur(b, { plus: true, kod: '8690000000024' });
    await tara(p); await p.waitForSelector('#uElForm'); ok('protein bilgisi yok mesajı', (await p.textContent('.umsg')).includes('protein bilgisi yok'));
    ok('sıvıda 100 ml etiketi', (await p.textContent('#uElForm')).includes("100 ml'deki")); await ctx.close(); }
  { const { p, ctx } = await kur(b, { plus: true, kod: '8690000000017', hata: true });
    await tara(p); await p.waitForSelector('#uElForm'); ok('internet yok mesajı', (await p.textContent('.umsg')).includes('İnternete bağlanılamadı')); await ctx.close(); }
  // 4) iptal: sessiz
  { const { p, ctx } = await kur(b, { plus: true, kod: '1', iptal: true });
    await p.click('#pBar'); await p.waitForTimeout(500); ok('iptalde sayfa ve uyarı yok', !(await p.$('#urunSh')) && !(await p.$('.toast'))); await ctx.close(); }
  // 5) Plus değil: ödeme ekranı
  { const { p, ctx } = await kur(b, { plus: false, kod: '8690000000017' });
    ok('Plus olmayanda ✦ işareti', !!(await p.$('#pBar .bpl')));
    await p.click('#pBar'); await p.waitForTimeout(500); ok('Plus olmayana ödeme ekranı', !!(await p.$('#paywall')) && !(await p.$('#urunSh')));
    ok('tarama açılmadı', !(await p.evaluate(() => window.__scanOp))); await ctx.close(); }
  // 6) İngilizce: eksik çeviri yok; 320 px
  { const { p, ctx, hatalar } = await kur(b, { plus: true, en: true, kod: '8690000000017', ios: true });
    await p.evaluate(() => window.__hf.I18.miss.clear());
    await tara(p); await p.waitForSelector('#uq-in'); ok('EN: İngilizce ürün adı', (await p.textContent('.uhd')).includes('Strained Yogurt'));
    await p.screenshot({ path: GIT + 'barkod-en.png' });
    await p.click('#uAdd'); await p.waitForTimeout(300); await p.click('#pOpen'); await p.waitForSelector('.bson'); await p.evaluate(() => window.__hf.closeSheet());
    await p.evaluate(() => window.__hf.render()); await tara(p); await p.waitForSelector('#uq-in'); await p.click('#uDuz').catch(() => {}); await p.evaluate(() => window.__hf.closeSheet());
    const t = (await gorunen(p)).filter(s => TR_HARF.test(s)); const m = await p.evaluate(() => [...window.__hf.I18.miss.keys()]);
    ok('EN: eksik çeviri yok', !m.length, m); ok('EN: Türkçe harf görünmüyor', !t.length, t); ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  { const { p, ctx } = await kur(b, { plus: false, w: 320 });
    const r = await p.evaluate(() => [...document.querySelectorAll('.dkft button')].map(x => [x.scrollWidth <= x.clientWidth + 1, x.textContent.trim()]));
    ok('320 px: alt düğmeler taşmıyor', r.every(x => x[0]), r); await p.screenshot({ path: GIT + 'barkod-320.png', clip: { x: 0, y: 0, width: 320, height: 852 } }); await ctx.close(); }
  console.log(`\n${gecen} geçti, ${kalan} kaldı`); await b.close(); process.exit(kalan ? 1 : 0); })();
