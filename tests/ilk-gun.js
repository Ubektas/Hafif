// İlk gün ve geri dönüş (2.0.15) testi: tarayıcıda www/index.html, sahte bildirim / mağaza / değerlendirme eklentileriyle, saat değiştirilerek.
// Onboarding hatırlatıcı adımı, ilk hafta bildirimleri (8000–8008), "bir süredir yoksun" (8100/8101), değerlendirme penceresi, Ayarlar → değerlendir.
// Çalıştırma: node tests/ilk-gun.js [playwright modül yolu]  → çıkış kodu 0 ise hepsi geçti
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
const KOPYA = path.join(os.tmpdir(), 'hafif-ilkgun-test.html');
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  if (son < 0) throw new Error('www/index.html beklenen yapıda değil');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={openPaywall,render,remSchedule,save,openSheet,askReview,get S(){return S},setTab(t){tab=t}};\n' + h.slice(son)); }
const URL = 'file://' + KOPYA;
let gecen = 0, kalan = 0;
const ok = (ad, k, d) => { k ? gecen++ : kalan++; console.log(k ? '✓' : '✗', ad, !k && d !== undefined ? '→ ' + JSON.stringify(d) : ''); };
const gun = (z, n) => { const x = new Date(z); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

function sahte({ izin, native, ios, abone }) {
  window.__bf = { schedule: 0, req: 0, review: 0, open: [] };
  const pend = new Map(); window.__pend = pend; window.__listeners = {};
  let perm = izin;
  const LN = {
    registerActionTypes: async () => ({}),
    checkPermissions: async () => ({ display: perm }),
    requestPermissions: async () => { window.__bf.req++; if (perm === 'prompt') perm = window.__izinCevap || 'granted'; return { display: perm }; },
    getPending: async () => ({ notifications: [...pend.values()] }),
    schedule: async ({ notifications }) => { window.__bf.schedule += notifications.length; notifications.forEach(n => pend.set(+n.id, n)); return {}; },
    cancel: async ({ notifications }) => { notifications.forEach(n => pend.delete(+n.id)); },
  };
  const ow = window.open; window.open = (u, t) => { window.__bf.open.push(u); return null; };
  if (native) window.Capacitor = { isNativePlatform: () => true, getPlatform: () => ios ? 'ios' : 'android',
    Plugins: { LocalNotifications: LN, InAppReview: { requestReview: async () => { window.__bf.review++; } }, App: { getLaunchUrl: async () => ({}), exitApp() {}, addListener() { return { remove() {} }; } } },
    addListener: (p, ev, fn) => { window.__listeners[ev] = fn; return { remove() {} }; } };
  const faz = m => ({ price: '₺' + (m / 1e6).toFixed(2).replace('.', ','), priceMicros: m, currency: 'TRY', billingPeriod: 'P1Y', paymentMode: 'PayAsYouGo' });
  const urun = { id: 'hafif_plus', offers: [{ id: 'hafif_plus@aylik', pricingPhases: [faz(99990000)] }, { id: 'hafif_plus@uc-aylik', pricingPhases: [faz(249990000)] }, { id: 'hafif_plus@yillik', pricingPhases: [faz(499990000)] }] };
  let owned = !!abone; const h = {}; const z = { approved() { return z; }, verified() { return z; }, receiptUpdated(f) { h.r = f; return z; }, productUpdated() { return z; }, finished() { return z; } };
  if (native) window.CdvPurchase = { Platform: { GOOGLE_PLAY: 'g', APPLE_APPSTORE: 'a' }, ProductType: { PAID_SUBSCRIPTION: 's' }, ErrorCode: {},
    store: { register() {}, when: () => z, initialize: async () => [], update: async () => {}, error() {}, get: id => id === 'hafif_plus' ? urun : null, owned: () => owned, restorePurchases: async () => {} } };
  window.__satinAl = () => { owned = true; h.r && h.r(); };
}
const hesap = (since, o = {}) => ({ profile: Object.assign({ startWeight: 96, goalWeight: 82, heightCm: 176, intervalDays: 7, onboarded: true, disclaimer: since, since, proteinGoal: 110, waterGoal: 2500, noCelebrate: true, trialEndSeen: since, rem: { on: true } }, o.profile || {}),
  weights: o.weights || [{ id: 'w1', date: since, kg: 96, t: 1 }], shots: o.shots || [], daily: o.daily || {}, steps: {} });

async function ac(b, { zaman, S, izin = 'granted', native = true, ios = false, abone = false, izinCevap }) {
  const ctx = await b.newContext({ locale: 'tr-TR', viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  await p.clock.setFixedTime(new Date(zaman));
  await p.addInitScript(([S, ic]) => { if (S && !localStorage.getItem('doz-defteri')) localStorage.setItem('doz-defteri', JSON.stringify(S)); if (ic) window.__izinCevap = ic; }, [S || null, izinCevap || null]);
  await p.addInitScript(sahte, { izin, native, ios, abone });
  await p.goto(URL); await p.waitForSelector('#view', { state: 'attached' });
  if (native) await p.evaluate(() => document.dispatchEvent(new Event('deviceready')));
  await p.waitForTimeout(600);
  return { p, ctx, hatalar };
}
const kur = async p => { await p.evaluate(() => window.__hf.remSchedule()); await p.waitForTimeout(150); return p.evaluate(() => [...window.__pend.keys()].filter(i => i >= 8000 && i < 8200).sort((a, b) => a - b)); };
const saat = (p, id) => p.evaluate(i => { const n = window.__pend.get(i); return n && new Date(n.schedule.at).toString().slice(4, 21); }, id);

(async () => {
  const b = await chromium.launch();
  const T0 = '2026-12-01';

  // 1) Yeni kurulum → onboarding → hatırlatıcı adımı → izin → bildirimler
  { const { p, ctx, hatalar } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt' });
    await p.waitForSelector('#onb'); await p.check('#obTos'); await p.click('[data-ob="next"]');
    await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.fill('#obGoal', '82'); await p.click('[data-ob="next"]');
    const ad = await p.textContent('#onb');
    ok('onboarding: hatırlatıcı adımı çıkıyor', ad.includes('Zamanında') && ad.includes('haber verelim') && ad.includes('Tartı, su ve takviyeler.') && ad.includes('internet gerekmez'), ad.slice(0, 120));
    await p.click('[data-ob="remon"]'); await p.waitForTimeout(400);
    ok('onboarding: izin istendi ve sonraki ekrana geçildi', (await p.evaluate(() => window.__bf.req)) === 1 && (await p.textContent('#onb')).includes('Yol haritan'));
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(3000);
    const L = await p.evaluate(() => [...window.__pend.keys()].filter(i => i >= 8000 && i < 8200).sort((a, b) => a - b));
    ok('kurulum günü: 8000, 8001, 8002, 8006, 8008, 8100, 8101 kurulu (8003 yok: tek tartı)', JSON.stringify(L) === '[8000,8001,8002,8006,8008,8100,8101]', L);
    ok('8000 bugün 20:00, 8001 yarın 08:00', (await saat(p, 8000)).includes('Dec 01 2026 20:00') && (await saat(p, 8001)).includes('Dec 02 2026 08:00'), [await saat(p, 8000), await saat(p, 8001)]);
    ok('8100 bugün+3 19:00, 8101 bugün+10 19:00', (await saat(p, 8100)).includes('Dec 04 2026 19:00') && (await saat(p, 8101)).includes('Dec 11 2026 19:00'), [await saat(p, 8100), await saat(p, 8101)]);
    const sl = await p.evaluate(() => [...window.__pend.values()].filter(x => x.id >= 8000 && x.id < 8200).map(x => new Date(x.schedule.at)).every(d => { const m = d.getHours() * 60 + d.getMinutes(); return m >= 480 && m <= 1290; }));
    ok('hepsi 08:00–21:30 arasında', sl);
    // su ve tartı girilince o günün bildirimi düşer
    await p.evaluate(() => { const S = window.__hf.S; S.daily['2026-12-01'] = { p: 0, w: 250, log: [] }; window.__hf.save(); });
    ok('su girilince 8000 düşüyor', !(await kur(p)).includes(8000));
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 1b) Akşam kurulumu (2.0.18): 0. gün su bildirimi = max(20:00, kurulum + 2 sa); 21:30'u geçerse kurulum 20:30'a kadarsa 21:30, sonra hiç
  for (const [kurulum, bekle] of [['18:00', '20:00'], ['19:45', '21:30'], ['20:15', '21:30'], ['20:45', null], ['22:00', null], ['09:00', '20:00']]) {
    const { p, ctx } = await ac(b, { zaman: T0 + 'T' + kurulum + ':00', izin: 'prompt' });
    await p.waitForSelector('#onb'); await p.check('#obTos'); await p.click('[data-ob="next"]');
    await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.fill('#obGoal', '82'); await p.click('[data-ob="next"]');
    await p.click('[data-ob="remon"]'); await p.waitForTimeout(400); await p.click('[data-ob="finish"]'); await p.waitForTimeout(3000);
    const L = await kur(p), s0 = await saat(p, 8000), s1 = await saat(p, 8001);
    ok(`kurulum ${kurulum} → 0. gün su bildirimi ${bekle || 'kurulmuyor'}; 1. gün 08:00 aynı`, (bekle ? L.includes(8000) && s0.includes('Dec 01 2026 ' + bekle) : !L.includes(8000)) && s1.includes('Dec 02 2026 08:00'), { L, s0, s1 });
    await ctx.close(); }
  // eski kullanıcı / yedekten gelen: kurulum saati yoksa 20:00 (değişmedi)
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T21:00:00', S: hesap(T0) });
    ok('kurulum saati kayıtlı değilse 0. gün 20:00 (21:00\'de geçmiş → kurulmaz, anında bildirim yok)', !(await kur(p)).includes(8000)); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(T0) });
    ok('kurulum saati kayıtlı değilse 0. gün 20:00', (await saat(p, 8000) || '').includes('Dec 01 2026 20:00') || (await kur(p)) && (await saat(p, 8000)).includes('Dec 01 2026 20:00')); await ctx.close(); }

  // 2) İzin verilmezse sessizce devam; Özet'te "Hatırlatıcıları aç" kartı
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt', izinCevap: 'denied' });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="1"]'); await p.click('[data-ob="next"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.fill('#obGoal', '82'); await p.click('[data-ob="next"]');
    ok('iğne kullananda metin "İğne günü, tartı ve su."', (await p.textContent('#onb')).includes('İğne günü, tartı ve su.'));
    await p.click('[data-ob="remon"]'); await p.waitForTimeout(400);
    const t = await p.evaluate(() => (document.querySelector('.toast') || {}).textContent || '');
    ok('izin yok: uyarı göstermeden sonraki ekrana geçti', (await p.textContent('#onb')).includes('Yol haritan') && !t.includes('izin'), t);
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(800);
    ok('izin yok: Özet\'te hatırlatıcı kartı var', (await p.textContent('#view')).includes('Hatırlatıcıları aç'));
    ok('izin yok: ilk hafta bildirimi kurulmadı', (await p.evaluate(() => [...window.__pend.keys()].length)) === 0); await ctx.close(); }

  // 3) "Şimdi değil" ve web önizlemesi
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', izin: 'prompt' });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    ok('onboarding: "Şimdilik atla" yok, kilo girilmeden Devam pasif', !(await p.$('[data-ob="skip"]')) && await p.evaluate(() => document.querySelector('[data-ob="next"]').disabled));
    ok('onboarding: hedef boşken "Hedefi sonra belirleyebilirsin" notu', await p.isVisible('#obGoalNote'));
    ok('onboarding: protein ve su alanı yok', !(await p.$('#obProt')) && !(await p.$('#obWater')));
    await p.fill('#obKg', '88'); await p.waitForTimeout(100);
    ok('onboarding: kilo girilince Devam açılıyor', await p.evaluate(() => !document.querySelector('[data-ob="next"]').disabled));
    await p.click('[data-ob="next"]');
    ok('hedefsiz → hatırlatıcı adımı', (await p.textContent('#onb')).includes('Zamanında'));
    await p.click('[data-ob="next"]'); await p.waitForTimeout(200);
    ok('"Şimdi değil" → izin sorulmadan son ekran', (await p.textContent('#onb')).includes('Her şey') && (await p.evaluate(() => window.__bf.req)) === 0);
    await p.click('[data-ob="finish"]'); await p.waitForTimeout(500);
    const H = await p.evaluate(() => ({ pr: window.__hf.S.profile.proteinGoal, su: window.__hf.S.profile.waterGoal }));
    ok('varsayılan hedefler: protein 88×1,35 → 120 g, su 2.500 ml', H.pr === 120 && H.su === 2500, H); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', native: false });
    await p.check('#obTos'); await p.click('[data-ob="next"]'); await p.click('[data-ob-uses="0"]'); await p.click('[data-ob="next"]');
    await p.fill('#obKg', '96'); await p.fill('#obGoal', '82'); await p.click('[data-ob="next"]');
    ok('web: hatırlatıcı adımı yok', !(await p.textContent('#onb')).includes('Zamanında')); await ctx.close(); }

  // 4) Tarihi ileri alarak: 1., 3., 6., 8. gün
  const iki = [{ id: 'w1', date: T0, kg: 96, t: 1 }, { id: 'w2', date: gun(T0, 1), kg: 95.4, t: 2 }];
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 1) + 'T07:00:00', S: hesap(T0) });
    const L = await kur(p); ok('1. gün 07:00: 8001 (08:00) var, 8000 yok', L.includes(8001) && !L.includes(8000), L);
    await p.evaluate(d => { window.__hf.S.weights.push({ id: 'wx', date: d, kg: 95.5, t: 9 }); window.__hf.save(); }, gun(T0, 1));
    ok('tartı girilince 8001 düşüyor', !(await kur(p)).includes(8001)); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0, { weights: iki }) });
    const L = await kur(p); ok('3. gün (2 tartı): 8003, 8006, 8008 var', L.includes(8003) && L.includes(8006) && L.includes(8008), L);
    ok('8003 3. gün 20:00', (await saat(p, 8003)).includes('Dec 04 2026 20:00')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0) });
    ok('3. gün (1 tartı): 8003 yok', !(await kur(p)).includes(8003)); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 6) + 'T10:00:00', S: hesap(T0) });
    const L = await kur(p); ok('6. gün: 8006 ve 8008 var', L.includes(8006) && L.includes(8008), L);
    const n = await p.evaluate(() => window.__pend.get(8006)); ok('8006 metni ve ödeme ekranı', n.title === 'Plus denemen yarın bitiyor' && n.extra.paywall === 'trialSoon', n);
    await p.evaluate(() => window.__satinAl()); await p.waitForTimeout(1600);
    const M = await p.evaluate(() => [...window.__pend.keys()]); ok('Plus alınınca 8006 ve 8008 düşüyor', !M.includes(8006) && !M.includes(8008), M); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 8) + 'T10:00:00', S: hesap(T0) });
    const L = await kur(p); ok('8. gün: yalnızca 8008 (ilk hafta) + 8100/8101', JSON.stringify(L) === '[8008,8100,8101]', L);
    await p.evaluate(() => window.__listeners.localNotificationActionPerformed({ actionId: 'tap', notification: { id: 8008, extra: { paywall: 'trialEnd' } } })); await p.waitForTimeout(600);
    ok('8008\'e dokununca ödeme ekranı (deneme bitti metni)', ((await p.textContent('#paywall')) || '').includes('dönemin bitti')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 6) + 'T10:00:00', S: hesap(T0) });
    await p.evaluate(() => window.__listeners.localNotificationActionPerformed({ actionId: 'tap', notification: { id: 8006, extra: { paywall: 'trialSoon' } } })); await p.waitForTimeout(600);
    ok('8006\'ya dokununca ödeme ekranı (yarın bitiyor metni)', ((await p.textContent('#paywall')) || '').includes('yarın bitiyor')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 9) + 'T10:00:00', S: hesap(T0) });
    ok('9. gün: ilk hafta bitti, yalnızca 8100/8101', JSON.stringify(await kur(p)) === '[8100,8101]'); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 2) + 'T10:00:00', S: hesap(T0, { profile: { rem: { on: false } } }) });
    ok('hatırlatıcılar kapalı: 8000–8101 kurulmuyor', (await kur(p)).length === 0); await ctx.close(); }

  // 4b) Dürtme bildirimleri günde en fazla 2 (2.0.19): 6. gün (pazartesi) Plus + tartı günü + Haftan hazır çakışıyor → Plus ve tartı kalır
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 6) + 'T07:00:00', S: hesap(T0, { profile: { rem: { on: true, water: true, prot: true } } }) });
    const tum = await p.evaluate(() => { window.__hf.remSchedule(); return new Promise(r => setTimeout(() => r([...window.__pend.values()].map(n => ({ id: n.id, at: new Date(n.schedule.at).toISOString().slice(0, 16) }))), 300)); });
    const bugun = tum.filter(x => x.at.startsWith('2026-12-07') || x.at.startsWith('2026-12-06T2'));
    const ids = bugun.map(x => x.id);
    ok('6. gün: 8006 (Plus) ve tartı günü (5000+) kuruldu, "Haftan hazır" (5300+) düştü', ids.includes(8006) && ids.some(i => i >= 5000 && i < 5300) && !ids.some(i => i >= 5300 && i < 5400), ids);
    ok('iğne/su/protein hatırlatıcıları sınıra girmiyor (su 3000+, protein 4000+ duruyor)', ids.some(i => i >= 3000 && i < 4000) && ids.some(i => i >= 4000 && i < 5000), ids);
    const gunler = {}; for (const x of tum) { const d = new Date(x.at + 'Z'); const g = x.at.slice(0, 10); if ((x.id >= 8000 && x.id <= 8008) || (x.id >= 5000 && x.id < 5400) || x.id === 8100 || x.id === 8101) gunler[g] = (gunler[g] || 0) + 1; }
    ok('hiçbir günde 2\'den fazla dürtme bildirimi yok', Object.values(gunler).every(n => n <= 2), gunler); await ctx.close(); }

  // 5) Değerlendirme penceresi
  const kayit3 = { weights: iki, daily: { [T0]: { p: 30, w: 500, log: [] } } };
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0, kayit3) });
    await p.waitForTimeout(3300); ok('3. gün ve ≥3 kayıt: değerlendirme açıldı (5 tartı/7 gün şartı yok)', (await p.evaluate(() => window.__bf.review)) === 1);
    await p.evaluate(() => { window.__hf.setTab('kilo'); window.__hf.render(); window.__hf.setTab('ozet'); window.__hf.render(); }); await p.waitForTimeout(3300);
    ok('aynı gün ikinci kez açılmıyor', (await p.evaluate(() => window.__bf.review)) === 1); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 2) + 'T10:00:00', S: hesap(T0, kayit3) });
    await p.waitForTimeout(3300); ok('2. gün: açılmıyor', (await p.evaluate(() => window.__bf.review)) === 0); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0, Object.assign({}, kayit3, { profile: { reviewAt: gun(T0, -20) } })) });
    await p.waitForTimeout(3300); ok('60 gün kuralı: 20 gün önce açıldıysa açılmıyor', (await p.evaluate(() => window.__bf.review)) === 0); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0, Object.assign({}, kayit3, { profile: { reviewAt: gun(T0, -70), reviewLog: [gun(T0, -300), gun(T0, -200), gun(T0, -70)] } })) });
    await p.waitForTimeout(3300); ok('365 günde 3 kez dolduysa açılmıyor', (await p.evaluate(() => window.__bf.review)) === 0); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: gun(T0, 3) + 'T10:00:00', S: hesap(T0, Object.assign({}, kayit3, { profile: { reviewAt: gun(T0, -70), reviewLog: [gun(T0, -400), gun(T0, -200), gun(T0, -70)] } })) });
    await p.waitForTimeout(3300); ok('365 günden eski kayıt sayılmıyor: açılıyor', (await p.evaluate(() => window.__bf.review)) === 1); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(T0, { profile: { usesShots: true } }) });
    await p.evaluate(() => window.__hf.openSheet('shot')); await p.waitForSelector('#fS');
    await p.evaluate(() => document.querySelector('#fS').requestSubmit()); await p.waitForTimeout(2300);
    ok('ilk iğne kaydı kurulum günündeyse açılmıyor (3. günden önce yok)', (await p.evaluate(() => window.__bf.review)) === 0); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: '2026-12-04T10:00:00', S: hesap(T0, { profile: { usesShots: true } }) });
    await p.evaluate(() => window.__hf.openSheet('shot')); await p.waitForSelector('#fS');
    await p.evaluate(() => document.querySelector('#fS').requestSubmit()); await p.waitForTimeout(2300);
    ok('ilk iğne kaydı 3. günde: açılıyor', (await p.evaluate(() => window.__bf.review)) === 1); await ctx.close(); }

  // 6) Ayarlar → Hafif'i değerlendir: mağaza sayfası, değerlendirme penceresi değil
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -30)), ios: true });
    await p.evaluate(() => { window.__hf.setTab('ayar'); window.__hf.render(); });
    ok('Ayarlar\'da "Hafif\'i değerlendir ⭐" satırı', ((await p.textContent('[data-rateapp]')) || '').includes("Hafif'i değerlendir ⭐"));
    await p.click('[data-rateapp]'); await p.waitForTimeout(300);
    const o = await p.evaluate(() => window.__bf); ok('iOS: App Store yorum sayfası, değerlendirme penceresi yok', o.open[0] === 'https://apps.apple.com/app/id6830226671?action=write-review' && o.review === 0, o); await ctx.close(); }
  { const { p, ctx } = await ac(b, { zaman: T0 + 'T10:00:00', S: hesap(gun(T0, -30)) });
    await p.evaluate(() => { window.__hf.setTab('ayar'); window.__hf.render(); }); await p.click('[data-rateapp]'); await p.waitForTimeout(1900);
    const o = await p.evaluate(() => window.__bf); ok('Android: market:// açılmazsa Play web sayfası; değerlendirme penceresi yok', o.open.includes('https://play.google.com/store/apps/details?id=com.ugurbektas.hafif') && o.review === 0, o); await ctx.close(); }

  await b.close();
  console.log(`\n${gecen} geçti, ${kalan} kaldı`);
  process.exit(kalan ? 1 : 0);
})();
