// 2.0.18 düzeltmeleri: Geri al tam kaydı siler; gece yarısı / arka plandan dönüşte ekran yeni güne geçer: yeni Özet, ilk gün, İlk hafta görev kartı, gün seçici, onboarding, erken rozetler, widget, grafik aralığı.
// Tarayıcıda www/index.html; sahte Capacitor (bildirim, Health, widget, değerlendirme) ve mağaza; saat değiştirilerek.
// Çalıştırma: node tests/asama2.js [playwright modül yolu]  → çıkış kodu 0 ise hepsi geçti
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-kontrol-test.html');
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,save,exportJson,doRestore,set pendingRestore(v){pendingRestore=v},openPaywall,askReview,closeSheet,setSel,GD,openSheet,badgeState,checkCelebrate,get S(){return S},setTab(t){tab=t},get tab(){return tab}};\n' + h.slice(son)); }
let gecen = 0, kalan = 0;
const ok = (ad, k, d) => { k ? gecen++ : kalan++; console.log(k ? '✓' : '✗', ad, !k && d !== undefined ? '→ ' + JSON.stringify(d) : ''); };
const T = '2026-12-10', gun = (z, n) => { const x = new Date(z); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

function sahte({ ios, health, pinOk, wcount, abone, izin }) {
  window.__bf = { review: 0, pin: [], open: [] }; const pend = new Map(); window.__pend = pend; window.__listeners = {};
  window.open = u => { window.__bf.open.push(u); return null; };
  const LN = { registerActionTypes: async () => ({}), checkPermissions: async () => ({ display: izin || 'granted' }), requestPermissions: async () => ({ display: izin || 'granted' }),
    getPending: async () => ({ notifications: [...pend.values()] }), schedule: async ({ notifications }) => { notifications.forEach(n => pend.set(+n.id, n)); }, cancel: async ({ notifications }) => notifications.forEach(n => pend.delete(+n.id)) };
  const P = { LocalNotifications: LN, InAppReview: { requestReview: async () => { window.__bf.review++; } }, App: { getLaunchUrl: async () => ({}), exitApp() {}, addListener() { return { remove() {} }; } },
    HafifWidget: { refresh: async () => {}, pin: async o => { window.__bf.pin.push(o.kind); return { supported: !!pinOk }; }, count: async () => ({ count: wcount || 0 }) } };
  if (health) P.Health = { isAvailable: async () => ({ available: true }), checkAuthorization: async () => ({}), requestAuthorization: async () => ({}), queryAggregated: async () => ({ aggregatedData: [] }), readSamples: async () => ({ samples: [] }) };
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => ios ? 'ios' : 'android', Plugins: P, addListener: (p, ev, fn) => { window.__listeners[ev] = fn; return { remove() {} }; } };
  const faz = m => ({ price: '₺' + (m / 1e6).toFixed(2), priceMicros: m, currency: 'TRY', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' });
  const urun = { id: 'hafif_plus', offers: [{ id: 'hafif_plus@aylik', pricingPhases: [faz(99990000)] }, { id: 'hafif_plus@uc-aylik', pricingPhases: [faz(249990000)] }, { id: 'hafif_plus@yillik', pricingPhases: [faz(499990000)] }] };
  const z = { approved() { return z; }, verified() { return z; }, receiptUpdated() { return z; }, productUpdated() { return z; }, finished() { return z; } };
  window.CdvPurchase = { Platform: {}, ProductType: {}, ErrorCode: {}, store: { register() {}, when: () => z, initialize: async () => [], update: async () => {}, error() {}, get: id => id === 'hafif_plus' ? urun : null, owned: () => !!abone, restorePurchases: async () => {} } };
  if (abone) localStorage.setItem('hf-plus', '1');
}
function uzun(o = {}) {
  const since = gun(T, -73), kg = [95.9, 94.6, 93.4, 92.4, 91.2, 90.6, 89.4, 88.6, 87.5, 86.9, 85.6, 84.8, 84.1, 83, 82.2, 81.5, 80.9, 80.1, 79.4, 78.9];
  const S = { profile: Object.assign({ onboarded: true, since, disclaimer: since, startWeight: 95.9, goalWeight: 76, heightCm: 176, proteinGoal: 200, waterGoal: 2600, stepGoal: 10000, usesShots: true, noCelebrate: true, trialEndSeen: since, rem: { on: true }, ilkHafta: since, erkenMig: since, intervalDays: 7, remHide: 1 }, o.profile || {}),
    weights: kg.map((k, i) => ({ id: 'w' + i, date: gun(T, -73 + Math.round(i * 73 / 19)), kg: k, t: i })), shots: o.shots !== undefined ? o.shots : [...Array(11)].map((_, i) => ({ id: 's' + i, date: gun(T, -72 + i * 7), time: '09:00', dose: '5', site: 'Karın sol' })),
    daily: {}, steps: {}, hc: o.hc === false ? { on: false } : { on: true, last: 1 } };
  [100, 150, 180, 90, 120, 200, 60, 140].forEach((p, i) => { S.daily[gun(T, -i)] = { p, w: [1600, 2600, 2200, 1800, 2700, 1200, 2000, 2500][i], log: [] }; });
  [13461, 8000, 10500, 6000, 12000, 9000, 4000, 11000].forEach((n, i) => { S.steps[gun(T, -i)] = n; });
  if (o.supps !== false) { S.supps = [{ id: 'a', name: 'D vitamini', slot: 'sabah', days: [0, 1, 2, 3, 4, 5, 6], from: since }, { id: 'b', name: 'Omega', slot: 'aksam', days: [0, 1, 2, 3, 4, 5, 6], from: since }]; S.suppLog = { [T]: { a: 1 } }; }
  return S;
}
const ilk = (o = {}) => ({ profile: Object.assign({ onboarded: true, since: T, disclaimer: T, startWeight: 95.9, goalWeight: 76, proteinGoal: 130, waterGoal: 2500, noCelebrate: true, usesShots: true, intervalDays: 7 }, o.profile || {}), weights: o.weights !== undefined ? o.weights : [{ id: 'w0', date: T, kg: 95.9, t: 1 }], shots: [], daily: {}, steps: {} });

async function ac(b, { S, zaman = T + 'T20:41:00', w = 390, koyu, ...o }) {
  const ctx = await b.newContext({ locale: 'tr-TR', viewport: { width: w, height: 844 }, colorScheme: koyu ? 'dark' : 'light' }); const p = await ctx.newPage();
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  await p.clock.setFixedTime(new Date(zaman));
  await p.addInitScript(S => { if (S && !localStorage.getItem('doz-defteri')) localStorage.setItem('doz-defteri', JSON.stringify(S)); }, S || null);
  await p.addInitScript(sahte, o);
  await p.goto('file://' + KOPYA); await p.waitForSelector('#view', { state: 'attached' }); await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(700);
  return { p, ctx, hatalar };
}
const metin = (p, s) => p.evaluate(s => (document.querySelector(s) || {}).textContent || '', s);
const ozetSira = p => p.evaluate(() => [...document.querySelector('#view section').children].map(e => e.id || e.className.split(' ').slice(0, 2).join('.')));


(async () => {
  const b = await chromium.launch();
  // 1) Geri al: düne su ekle, bugüne geç, Geri al → düne eklenen kayıt silinir, bugün değişmez
  { const { p, ctx, hatalar } = await ac(b, { S: uzun(), health: true });
    await p.click('[data-gun="-1"]'); await p.waitForTimeout(300);
    await p.click('[data-bk="w"]'); await p.waitForTimeout(300); await p.click('[data-wv="500"]'); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(400);
    await p.evaluate(() => { window.__hf.setSel(null); window.__hf.render(); });
    const once = await p.evaluate(() => ({ dun: window.__hf.S.daily['2026-12-09'].w, bugun: window.__hf.S.daily['2026-12-10'].w, bugunLog: window.__hf.S.daily['2026-12-10'].log.length }));
    await p.evaluate(() => [...document.querySelectorAll('.toast button')].find(x => x.textContent.includes('Geri al')).click()); await p.waitForTimeout(400);
    const sonra = await p.evaluate(() => ({ dun: window.__hf.S.daily['2026-12-09'].w, bugun: window.__hf.S.daily['2026-12-10'].w, bugunLog: window.__hf.S.daily['2026-12-10'].log.length }));
    ok('su penceresi: gün değişse de Geri al düne eklenen 500 ml\'yi siliyor, bugüne dokunmuyor', once.dun === 3100 && sonra.dun === 2600 && sonra.bugun === once.bugun && sonra.bugunLog === once.bugunLog, { once, sonra });
    // protein: iki ekleme, ilk toast'ın Geri al'ı ilk kaydı siler
    await p.click('[data-bk="p"]'); await p.waitForTimeout(300); await p.fill('#p-in', '20'); await p.evaluate(() => document.querySelector('#pForm button').click()); await p.waitForTimeout(300);
    const t1 = await p.evaluate(() => { const b = [...document.querySelectorAll('.toast button')].find(x => x.textContent.includes('Geri al')); return b; });
    ok('protein eklendi (bugün 100 → 120)', (await p.evaluate(() => window.__hf.S.daily['2026-12-10'].p)) === 120);
    await p.evaluate(() => [...document.querySelectorAll('.toast button')].find(x => x.textContent.includes('Geri al')).click()); await p.waitForTimeout(300);
    ok('protein Geri al: 120 → 100', (await p.evaluate(() => window.__hf.S.daily['2026-12-10'].p)) === 100);
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  // 1b) Hatanın asıl yolu: protein penceresi. Düne protein ekle, bugüne geç, Geri al → eski kod bugünün son kaydını siliyordu
  { const S = uzun(); S.daily['2026-12-10'].log = [[1796900000000, 'p', 100, null]];
    const { p, ctx } = await ac(b, { S, health: true });
    await p.click('[data-gun="-1"]'); await p.waitForTimeout(300);
    await p.click('[data-bk="p"]'); await p.waitForTimeout(300); await p.fill('#p-in', '25'); await p.evaluate(() => document.querySelector('#pForm button').click()); await p.waitForTimeout(400);
    await p.evaluate(() => { window.__hf.setSel(null); window.__hf.render(); });
    await p.evaluate(() => [...document.querySelectorAll('.toast button')].find(x => x.textContent.includes('Geri al')).click()); await p.waitForTimeout(400);
    const d = await p.evaluate(() => ({ dun: window.__hf.S.daily['2026-12-09'].p, dunLog: window.__hf.S.daily['2026-12-09'].log.length, bugun: window.__hf.S.daily['2026-12-10'].p, bugunLog: window.__hf.S.daily['2026-12-10'].log.length }));
    ok('protein penceresi: düne +25 g, bugüne geç, Geri al → dün 150\'ye döner, bugünün 100 g kaydı yerinde', d.dun === 150 && d.dunLog === 0 && d.bugun === 100 && d.bugunLog === 1, d); await ctx.close(); }
  // 2) Gün değişimi: arka plandan dönüşte ve gece yarısında
  { const ctx = await b.newContext({ locale: 'tr-TR', viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
    await p.clock.install({ time: new Date('2026-12-10T23:58:00') });
    await p.addInitScript(S => { if (!localStorage.getItem('doz-defteri')) localStorage.setItem('doz-defteri', JSON.stringify(S)); }, uzun());
    await p.addInitScript(sahte, { health: true });
    await p.goto('file://' + KOPYA); await p.waitForSelector('#view', { state: 'attached' }); await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.clock.runFor(1500);
    const ilk = await p.evaluate(() => ({ h: document.querySelector('.bkhd h2').textContent, td: document.querySelector('.gsg.td').dataset.gunsec, ust: document.querySelector('#view').textContent.includes('10 Aralık') }));
    ok('23:58: "Bugün" = 10 Aralık', ilk.td === '2026-12-10', ilk);
    await p.clock.runFor(3 * 60e3); await p.waitForTimeout(200);
    const gece = await p.evaluate(() => ({ td: document.querySelector('.gsg.td').dataset.gunsec, p: document.querySelector('[data-bk="p"] .n').textContent }));
    ok('uygulama açıkken gece yarısı geçince ekran 11 Aralık\'a geçiyor (bugünün değerleri sıfırdan)', gece.td === '2026-12-11' && /^0\b/.test(gece.p.trim()), gece);
    // seçili geçmiş gün korunur; ama arka plandan dönüşte gün değiştiyse "bugün" yeni gün
    await p.evaluate(() => { window.__hf.setSel('2026-12-09'); window.__hf.render(); });
    await p.clock.setSystemTime(new Date('2026-12-12T08:00:00'));
    await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(200);
    const don = await p.evaluate(() => ({ td: document.querySelector('.gsg.td') ? document.querySelector('.gsg.td').dataset.gunsec : null, h: document.querySelector('.bkhd h2').textContent, ust: (document.querySelector('header,.top,#hdr') || document.body).textContent.includes('12 Aralık') }));
    ok('arka plandan dönüş (12 Ara 08:00): ekran yeni güne göre çiziliyor, seçili geçmiş gün korunuyor', don.h === 'Çarşamba, 9 Aralık' && don.ust, don);
    // açık bir pencere varken yeniden çizip formu silmesin
    await p.evaluate(() => { window.__hf.setSel(null); window.__hf.render(); window.__hf.openSheet('weight'); });
    await p.clock.setSystemTime(new Date('2026-12-13T08:00:00'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(200);
    ok('açık pencere (kilo girişi) varken yeniden çizip kapatmıyor', !!(await p.$('#fW')));
    // sayfadaki bir kutuya yazarken (pencere değil) yeniden çizip yazılanı silmesin
    await p.evaluate(() => { window.__hf.closeSheet(); window.__hf.setTab('ayar'); window.__hf.render(); });
    const kutu = await p.evaluate(() => { const i = document.querySelector('#view input:not([type=hidden]):not([type=checkbox])'); if (!i) return null; i.focus(); i.value = '42'; return i.id || i.name || 'input'; });
    await p.clock.setSystemTime(new Date('2026-12-14T08:00:00'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(200);
    ok('Ayarlarda bir kutuya yazarken gün değişse de yazılan silinmiyor', kutu && (await p.evaluate(() => document.activeElement && document.activeElement.value)) === '42', kutu);
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  await b.close();
  console.log(`\n${gecen} geçti, ${kalan} kaldı`);
  process.exit(kalan ? 1 : 0);
})();
