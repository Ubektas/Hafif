// İngilizce sürüm (2.0.20) testi: dil seçimi, birimler (lb / fl oz / ft-in; veri metrik), mağaza denemesi ve ödeme ekranı,
// İngilizcede deneme bildirimlerinin olmaması, hafta başı, sayımda dil alanı, Türkçeye etkisizlik.
// Çalıştırma: node tests/ingilizce.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-ingilizce-test.html'), URL_ = 'file://' + KOPYA;
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,save,closeSheet,openSheet,openPaywall,remSchedule,finishOnboard,trialLeft,tx,birim,get I18(){return I18},get OB(){return OB},set OB(v){OB=v},get S(){return S},setTab(t){tab=t},get tab(){return tab}};\n' + h.slice(son)); }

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

async function ac(b, { locale, S, deneme = false, ios = false, zaman = T0 + 'T10:00:00' }) {
  const ctx = await b.newContext({ locale, viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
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

(async () => {
  const b = await chromium.launch();

  // 1) Türkçe cihaz: Türkçe, metrik, deneme teklifi gösterilmez
  { const { p, ctx, hatalar } = await ac(b, { locale: 'tr-TR', S: hesap(), deneme: true });
    const d = await p.evaluate(() => ({ lang: window.__hf.I18.lang, lb: window.__hf.I18.lb, oz: window.__hf.I18.oz, html: document.documentElement.lang }));
    ok('tr-TR: dil Türkçe, birimler metrik', d.lang === 'tr' && !d.lb && !d.oz && d.html === 'tr', d);
    await sekme(p, 'kilo'); const t = (await gorunen(p)).join(' ');
    ok('tr-TR: Kilo ekranı Türkçe ve kg', t.includes('kg') && !/\blb\b/.test(t) && TR_HARF.test(t), t.slice(0, 200));
    await p.evaluate(() => window.__hf.openPaywall('kilit')); await p.waitForTimeout(300);
    const pw = await p.evaluate(() => ({ uc: !!document.querySelector('[data-pw="uc-aylik"]'), btn: document.querySelector('#pwBuy').innerText }));
    ok('tr-TR: ödeme ekranında 3 aylık plan duruyor', pw.uc, pw);
    ok('tr-TR: uygulamanın adı Hafif (ödeme ekranı Hafif Plus)', await p.evaluate(() => /HAF[İI]F PLUS/i.test(document.querySelector('#paywall').innerText)));
    ok('tr-TR: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 2) en-US yeni kurulum, mağazada deneme var: kurulum biter → ödeme ekranı, kart denemesi
  { const { p, ctx, hatalar } = await ac(b, { locale: 'en-US', S: null, deneme: true });
    const d = await p.evaluate(() => ({ lang: window.__hf.I18.lang, us: window.__hf.I18.us, lb: window.__hf.I18.lb, oz: window.__hf.I18.oz, inc: window.__hf.I18.inc }));
    ok('en-US: dil İngilizce, lb / fl oz / in', d.lang === 'en' && d.us && d.lb && d.oz && d.inc, d);
    const ob = (await gorunen(p)).join(' ');
    ok('en-US: kurulum ekranı İngilizce, Türkçe harf yok', ob.length > 20 && !TR_HARF.test(ob), ob.slice(0, 300));
    await p.evaluate(() => { const H = window.__hf; H.OB = Object.assign(H.OB || {}, { step: 9, uses: true, kg: '200', goal: '180', h: "5'7", age: '40', dose: '2.5', last: '2026-12-05', time: '09:00' }); H.finishOnboard(); });
    await p.waitForTimeout(900);
    const P = await p.evaluate(() => { const P = window.__hf.S.profile; return { sw: P.startWeight, gw: P.goalWeight, h: P.heightCm, kart: P.kartDeneme, w: window.__hf.S.weights.map(x => x.kg) }; });
    ok('en-US: 200 lb / 180 lb / 5\'7" metrik saklandı (90.7 kg, 81.6 kg, 170 cm)', Math.abs(P.sw - 90.72) < 0.05 && Math.abs(P.gw - 81.65) < 0.05 && Math.abs(P.h - 170.18) < 0.6, P);
    ok('en-US: mağaza denemesi uygun → kartDeneme işaretlendi', P.kart === 1, P);
    const pw = await p.evaluate(() => { const q = s => { const e = document.querySelector(s); return e ? e.innerText.trim() : null; };
      return { var: !!document.querySelector('#paywall'), btn: q('#pwBuy'), then: q('#pwThen'), not: q('#pwNot'), x: !!document.querySelector('#pwX'), uc: !!document.querySelector('[data-pw="uc-aylik"]'),
        sec: (document.querySelector('[data-pw][aria-checked="true"]') || {}).dataset?.pw, restore: !!document.querySelector('#pwRestore'), linkler: [...document.querySelectorAll('#paywall a')].map(a => a.href) }; });
    ok('en-US: kurulumun sonunda ödeme ekranı açıldı, yıllık seçili', pw.var && pw.sec === 'yillik', pw);
    ok('en-US: "Start your 3-day free trial" / "Then $39.99/year. Cancel anytime." / "Not now"', /Start your 3-day free trial/i.test(pw.btn || '') && pw.then === 'Then $39.99/year. Cancel anytime.' && /^Not now$/i.test(pw.not || ''), pw);
    ok('en-US: 3 aylık plan gizli, kapat düğmesi ve Geri yükle var', !pw.uc && pw.x && pw.restore, pw);
    ok('en-US: Kullanım koşulları ve İngilizce gizlilik bağlantısı', pw.linkler.some(u => u.includes('play.google.com/about/play-terms')) && pw.linkler.some(u => /hafif-gizlilik\/en\//.test(u)), pw.linkler);
    const ekran = await p.evaluate(() => document.querySelector('#paywall').innerText);
    ok('en-US: ödeme ekranında Light Plus yazıyor, Hafif yok', /Light Plus/.test(ekran) && !/Hafif/.test(ekran), ekran.slice(0, 120));
    ok('en-US: ödeme ekranında Türkçe harf ve ₺ yok', !TR_HARF.test(ekran) && !ekran.includes('₺'), ekran.split('\n').filter(s => TR_HARF.test(s) || s.includes('₺')));
    await p.click('#pwBuy'); await p.waitForTimeout(400);
    const sat = await p.evaluate(() => ({ s: window.__siparis, q: JSON.parse(localStorage.getItem('hf-say-q') || '[]').map(x => x.o).filter(o => ['satin_alma', 'deneme_basladi', 'odeme_ekrani', 'kurulum_bitti'].includes(o.e)) }));
    ok('en-US: denemeyle sipariş deneme3 teklifinden verildi', sat.s === 'hafif_plus@yillik@deneme3', sat.s);
    ok('sayım: odeme_ekrani kaynak=onboarding, satin_alma teklif=deneme, deneme_basladi, hepsinde dil=en',
      sat.q.some(o => o.e === 'odeme_ekrani' && o.kaynak === 'onboarding') && sat.q.some(o => o.e === 'satin_alma' && o.teklif === 'deneme') && sat.q.some(o => o.e === 'deneme_basladi') && sat.q.every(o => o.dil === 'en'), sat.q);
    const tl = await p.evaluate(() => window.__hf.trialLeft());
    ok('kart denemesinde uygulama içi deneme sayılmıyor (trialLeft 0)', tl === 0, tl);
    await p.evaluate(() => window.__hf.remSchedule()); await p.waitForTimeout(500);
    const ids = await p.evaluate(() => [...window.__pend.keys()]);
    ok('İngilizcede 6. ve 8. gün deneme bildirimi yok (8006, 8008)', !ids.includes(8006) && !ids.includes(8008), ids.filter(i => i >= 8000 && i < 8100));
    ok('en-US kurulum: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 2b) iPhone, en-GB: App Store tanıtım teklifi (1 hafta ücretsiz) → aynı akış, £
  { const { p, ctx, hatalar } = await ac(b, { locale: 'en-GB', S: null, deneme: true, ios: true });
    await p.evaluate(() => { const H = window.__hf; H.OB = Object.assign(H.OB || {}, { step: 9, uses: false, kg: '93', goal: '80', h: '170', age: '40' }); H.finishOnboard(); }); await p.waitForTimeout(900);
    const pw = await p.evaluate(() => ({ then: (document.querySelector('#pwThen') || {}).innerText, kart: window.__hf.S.profile.kartDeneme, btn: (document.querySelector('#pwBuy') || {}).innerText, linkler: [...document.querySelectorAll('#paywall a')].map(a => a.href) }));
    ok('iPhone en-GB: tanıtım teklifiyle ödeme ekranı, Apple EULA bağlantısı', pw.kart === 1 && /3-day free trial/i.test(pw.btn || '') && pw.linkler.some(u => u.includes('apple.com/legal')) && (pw.then || '').includes('£34.99'), pw);
    ok('iPhone en-GB: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 3) en-US, mağazada deneme yok: uygulama içi 7 gün deneme, kart denemesi yok
  { const { p, ctx } = await ac(b, { locale: 'en-US', S: null, deneme: false });
    await p.evaluate(() => { const H = window.__hf; H.OB = Object.assign(H.OB || {}, { step: 9, uses: false, kg: '200', goal: '180', h: '67', age: '40' }); H.finishOnboard(); }); await p.waitForTimeout(900);
    const d = await p.evaluate(() => ({ kart: window.__hf.S.profile.kartDeneme, pw: !!document.querySelector('#paywall'), tl: window.__hf.trialLeft(), h: window.__hf.S.profile.heightCm }));
    ok('en-US denemesiz: ödeme ekranı açılmıyor, uygulama içi deneme sürüyor', !d.kart && !d.pw && d.tl > 0, d);
    ok('boy yalnız inç olarak (67) da kabul ediliyor → 170 cm', Math.abs(d.h - 170.18) < 0.6, d.h); await ctx.close(); }

  // 4) en-US ekranlar: lb, fl oz, 12 saat, pazar başlangıcı, Türkçe kalmamış
  { const { p, ctx, hatalar } = await ac(b, { locale: 'en-US', S: hesap() });
    for (const t of ['ozet', 'kilo', 'igne', 'ayar']) { await sekme(p, t); const a = await gorunen(p); const tr = a.filter(s => TR_HARF.test(s));
      ok(`en-US ${t}: görünen metinde Türkçe harf yok`, !tr.length, tr.slice(0, 8));
      const ad = a.filter(s => /\bHafif\b/.test(s)); ok(`en-US ${t}: uygulamanın adı Light (Hafif yazmıyor)`, !ad.length && (t !== 'ozet' || a.some(s => /\bLight\b/.test(s))), ad.slice(0, 5)); }
    await sekme(p, 'kilo'); const k = (await gorunen(p)).join(' ');
    ok('en-US Kilo: 88.5 kg → 195.1 lb gösteriliyor', /195[.,]1\s?lb/.test(k) && !/\bkg\b/.test(k), k.slice(0, 300));
    await sekme(p, 'ozet'); const o = (await gorunen(p)).join(' ');
    ok('en-US Özet: su fl oz cinsinden', /fl oz/.test(o) && !/\bml\b/.test(o), o.slice(0, 300));
    const gl = await p.evaluate(() => [...document.querySelectorAll('.gsg small')].map(e => e.innerText.trim()));
    ok('en-US: gün şeridi pazar ile başlıyor', gl[0] === 'Su' && gl[1] === 'Mo', gl);
    const miss = await p.evaluate(() => [...window.__hf.I18.miss.keys()]);
    ok('en-US: sözlükte bulunamayan metin yok', !miss.length, miss.slice(0, 10));
    ok('en-US ekranlar: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 5) en-GB: kg, ml, cm; pazartesi başlangıcı; birim değiştirme; dil Türkçe seçimi
  { const { p, ctx, hatalar } = await ac(b, { locale: 'en-GB', S: hesap() });
    const d = await p.evaluate(() => ({ lang: window.__hf.I18.lang, us: window.__hf.I18.us, lb: window.__hf.I18.lb, oz: window.__hf.I18.oz, inc: window.__hf.I18.inc }));
    ok('en-GB: İngilizce, kg / ml / cm', d.lang === 'en' && !d.us && !d.lb && !d.oz && !d.inc, d);
    await sekme(p, 'kilo'); const k = (await gorunen(p)).join(' ');
    ok('en-GB Kilo: 88.5 kg nokta ondalıkla', /88\.5\s?kg/.test(k), k.slice(0, 300));
    await sekme(p, 'ozet'); const gl = await p.evaluate(() => [...document.querySelectorAll('.gsg small')].map(e => e.innerText.trim()));
    ok('en-GB: gün şeridi pazartesi ile başlıyor', gl[0] === 'Mo', gl);
    await sekme(p, 'ayar');
    const ay = await p.evaluate(() => ({ dil: [...document.querySelectorAll('[data-lang-set]')].map(e => e.lastChild.textContent.trim()), birim: [...document.querySelectorAll('[data-unit-set]')].map(e => e.dataset.unitSet) }));
    ok('Ayarlar: Dil kartı (Automatic / Türkçe / English / Deutsch / Français / Español) ve birim seçenekleri', ay.dil.length === 6 && ay.dil.includes('Deutsch') && ay.dil.includes('Türkçe') && ay.dil.includes('English') && ay.birim.includes('w:lb') && ay.birim.includes('v:oz') && ay.birim.includes('h:in'), ay);
    await p.click('[data-unit-set="w:lb"]'); await p.waitForTimeout(300);
    await sekme(p, 'kilo'); const k2 = (await gorunen(p)).join(' ');
    const sk = await p.evaluate(() => window.__hf.S.weights.map(x => x.kg));
    ok('birim lb seçilince gösterim lb, kayıtlar kg kalıyor', /195[.,]1\s?lb/.test(k2) && sk.includes(88.5), { sk, k: k2.slice(0, 200) });
    await sekme(p, 'ayar'); await Promise.all([p.waitForEvent('load', { timeout: 8000 }).catch(() => {}), p.click('[data-lang-set="tr"]')]); await p.waitForTimeout(1200);
    const tr = await p.evaluate(() => ({ lang: window.__hf.I18.lang, lb: window.__hf.I18.lb }));
    ok('Ayarlar → Türkçe: uygulama Türkçe ve metrik oldu', tr.lang === 'tr' && !tr.lb, tr);
    ok('en-GB: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 6) Türkçe cihazda Ayarlar → English
  { const { p, ctx } = await ac(b, { locale: 'tr-TR', S: hesap() });
    await sekme(p, 'ayar'); await Promise.all([p.waitForEvent('load', { timeout: 8000 }).catch(() => {}), p.click('[data-lang-set="en"]')]); await p.waitForTimeout(1200);
    const d = await p.evaluate(() => ({ lang: window.__hf.I18.lang, reg: window.__hf.I18.reg, lb: window.__hf.I18.lb }));
    ok('tr-TR cihazda English seçilince İngilizce, bölge TR → metrik', d.lang === 'en' && !d.lb, d);
    await ctx.close(); }

  // 7) tx: kalıplar ve birimler
  { const { p, ctx } = await ac(b, { locale: 'en-US', S: hesap() });
    const r = await p.evaluate(() => { const t = window.__hf.tx; return [t('3 gün sonra'), t("18:30'da, hedefin dolmadıysa"), t('Son girişi geri al (Süt, +7 g protein)'), t('Hatırlatıcılar kuruluyor…')]; });
    ok('tx: sayı, 12 saat ve kalıplar', r[1] === "at 6:30 PM, if you haven't hit your goal" && /^Undo last entry \(.+, \+7 g protein\)$/.test(r[2]) && r[3] === 'Setting up reminders…' && !TR_HARF.test(r[0]), r);
    await ctx.close(); }

  await b.close();
  console.log(`\n${gecen} geçti, ${kalan} kaldı`); process.exit(kalan ? 1 : 0);
})();
