// Aşama 2 (2.0.16) testi: yeni Özet, ilk gün, İlk hafta görev kartı, gün seçici, onboarding, erken rozetler, widget, grafik aralığı.
// Tarayıcıda www/index.html; sahte Capacitor (bildirim, Health, widget, değerlendirme) ve mağaza; saat değiştirilerek.
// Çalıştırma: node tests/asama2.js [playwright modül yolu]  → çıkış kodu 0 ise hepsi geçti
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-asama2-test.html');
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,save,closeSheet,setSel,GD,openSheet,badgeState,checkCelebrate,get S(){return S},setTab(t){tab=t},get tab(){return tab}};\n' + h.slice(son)); }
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
  const S = { profile: Object.assign({ sayimNotu: 1, onboarded: true, since, disclaimer: since, startWeight: 95.9, goalWeight: 76, heightCm: 176, proteinGoal: 200, waterGoal: 2600, stepGoal: 10000, usesShots: true, noCelebrate: true, trialEndSeen: since, rem: { on: true }, ilkHafta: since, erkenMig: since, intervalDays: 7, remHide: 1 }, o.profile || {}),
    weights: kg.map((k, i) => ({ id: 'w' + i, date: gun(T, -73 + Math.round(i * 73 / 19)), kg: k, t: i })), shots: o.shots !== undefined ? o.shots : [...Array(11)].map((_, i) => ({ id: 's' + i, date: gun(T, -72 + i * 7), time: '09:00', dose: '5', site: 'Karın sol' })),
    daily: {}, steps: {}, hc: o.hc === false ? { on: false } : { on: true, last: 1 } };
  [100, 150, 180, 90, 120, 200, 60, 140].forEach((p, i) => { S.daily[gun(T, -i)] = { p, w: [1600, 2600, 2200, 1800, 2700, 1200, 2000, 2500][i], log: [] }; });
  [13461, 8000, 10500, 6000, 12000, 9000, 4000, 11000].forEach((n, i) => { S.steps[gun(T, -i)] = n; });
  if (o.supps !== false) { S.supps = [{ id: 'a', name: 'D vitamini', slot: 'sabah', days: [0, 1, 2, 3, 4, 5, 6], from: since }, { id: 'b', name: 'Omega', slot: 'aksam', days: [0, 1, 2, 3, 4, 5, 6], from: since }]; S.suppLog = { [T]: { a: 1 } }; }
  return S;
}
const ilk = (o = {}) => ({ profile: Object.assign({ sayimNotu: 1, onboarded: true, since: T, disclaimer: T, startWeight: 95.9, goalWeight: 76, proteinGoal: 130, waterGoal: 2500, noCelebrate: true, usesShots: true, intervalDays: 7 }, o.profile || {}), weights: o.weights !== undefined ? o.weights : [{ id: 'w0', date: T, kg: 95.9, t: 1 }], shots: [], daily: {}, steps: {} });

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

  // 1) Uzun kullanıcı: düzen ve halka
  { const { p, ctx, hatalar } = await ac(b, { S: uzun(), health: true });
    const sira = await ozetSira(p);
    ok('düzen: kahraman · Bugün · (tek kart) · hızlı eylemler · sıradaki', sira[0] === 'heroWrap' && sira.includes('bkart') && sira[sira.length - 2].startsWith('hzle') && sira[sira.length - 1].includes('sqk'), sira);
    const arada = sira.slice(sira.indexOf('bkart') + 1, sira.findIndex(x => x.startsWith('hzle')));
    ok('Bugün ile hızlı eylemler arasında en fazla 1 kart', arada.length <= 1, arada);
    const h = await metin(p, '.hz');
    ok('kahraman: "İlk iğneden bu yana", −15,7 kg, %, hedef, haftada, hedefe', /İlk iğneden bu yana · \d+ gün/.test(h) && h.includes('−15,7') && /%\d+/.test(h) && h.includes('hedef 76') && h.includes('Haftada') && h.includes('hedefe 2,9'), h.slice(0, 160));
    // halka: protein 100/200=.5, su 1,6/2,6=.615, adım 13461/10000→1, takviye 1/2=.5 → %65
    ok('halka: görünen hedeflerin düz ortalaması, her biri en fazla %100', (await metin(p, '.bkhalka b')) === '%65', await metin(p, '.bkhalka b'));
    ok('adım tamamlanınca ✓', await p.evaluate(() => !!document.querySelector('[data-bk="st"].ok .ck')));
    ok('sıradaki: iğne ve rozet', (await metin(p, '.sqk')).includes('Sıradaki iğne') && (await metin(p, '.sqk')).includes('Sıradaki rozet'));
    ok('hızlı eylemler: Kilo · Öğün · Su · İğne', (await metin(p, '.hzle')).replace(/\s+/g, '') === 'KiloÖğünSuİğne', await metin(p, '.hzle'));
    ok('alt "+" duruyor', await p.isVisible('#navPlus'));
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 2) İğnesiz, adımsız (Android: Bağla), takviyesiz
  { const { p, ctx } = await ac(b, { S: uzun({ profile: { usesShots: false }, shots: [], hc: false, supps: false }), health: true });
    ok('iğnesiz: kahraman "Başlangıçtan bu yana"', (await metin(p, '.hz')).includes('Başlangıçtan bu yana'));
    ok('iğnesiz: "Sıradaki tartı"', (await metin(p, '.sqk')).includes('Sıradaki tartı'));
    ok('iğnesiz: hızlı eylemde İğne yerine Takviye', (await metin(p, '.hzle')).replace(/\s+/g, '') === 'KiloÖğünSuTakviye');
    ok('Android adım bağlı değil: satırda "Bağla"', await p.evaluate(() => !!document.querySelector('.bkr.bag [data-hc]')));
    ok('takviye programı yok: satır gizli', !(await p.$('[data-bk="sp"]')));
    // halka yalnızca protein + su: (.5 + .615)/2 = %56
    ok('halka "Bağla" ve gizli satırları saymıyor', (await metin(p, '.bkhalka b')) === '%56', await metin(p, '.bkhalka b')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: uzun({ hc: false }), health: true, ios: true });
    ok('iPhone, Apple Sağlık bağlı değil: adım satırı gizli', !(await p.$('[data-bk="st"]')) && !(await p.$('.bkr.bag')));
    ok('iPhone: halka 3 hedef (protein, su, takviye) = %54', (await metin(p, '.bkhalka b')) === '%54', await metin(p, '.bkhalka b')); await ctx.close(); }

  // 3) İlk gün: 0 ve 1 tartı
  { const { p, ctx } = await ac(b, { S: ilk({ weights: [] }) });
    ok('0 tartı: "Bugün başlıyorsun" ve "Bugünkü kilonu gir"', (await metin(p, '.hz')).includes('Bugün başlıyorsun') && !!(await p.$('.hzgir')));
    ok('0 tartı: eski "Takibe başla" ekranı yok, Bugün kartı var', !(await metin(p, '#view')).includes('Takibe başla') && !!(await p.$('#bkart')));
    ok('0 tartı: halka %0', (await metin(p, '.bkhalka b')) === '%0');
    await p.click('.hzgir'); await p.waitForTimeout(300); ok('"Bugünkü kilonu gir" kilo penceresini açıyor', !!(await p.$('#fW'))); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: ilk() });
    const h = await metin(p, '.hz'); ok('1 tartı: büyük kilo 95,9 ve hedef + tahmini aralık', h.includes('95,9') && h.includes('hedef 76') && h.includes('~'), h);
    ok('1 tartı: eğri yerine kesikli hedef çizgisi', !!(await p.$('.hzline')) && !(await p.$('.hzsp'))); await ctx.close(); }

  // 4) İlk hafta görev kartı
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { rem: { on: false } } }) });
    ok('görev kartı: kahramanın altında, "İlk haftan · 1/5"', (await ozetSira(p))[1].startsWith('card.ihk') && (await metin(p, '.ihk h2')) === 'İlk haftan · 1/5', [await ozetSira(p), await metin(p, '.ihk h2')]);
    ok('görev kartı: iğne kullanana "İlk iğne kaydı"', (await metin(p, '.ihk')).includes('İlk iğne kaydı'));
    await p.click('[data-ih="su"]'); await p.waitForTimeout(300); ok('madde dokununca ilgili ekran (su)', !!(await p.$('#fWa'))); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(600);
    ok('su eklenince 2/5', (await metin(p, '.ihk h2')) === 'İlk haftan · 2/5');
    await p.click('[data-ihx]'); await p.waitForTimeout(300); ok('× ile gizleniyor', !(await p.$('.ihk'))); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { usesShots: false } }) });
    ok('iğnesizde "İlk protein kaydı"', (await metin(p, '.ihk')).includes('İlk protein kaydı')); await ctx.close(); }
  for (const g of [0, 7, 8]) { const { p, ctx } = await ac(b, { S: ilk(), zaman: gun(T, g) + 'T10:00:00' });
    ok(`görev kartı ${g}. gün: ${g <= 7 ? 'görünüyor' : 'görünmüyor'}`, !!(await p.$('.ihk')) === (g <= 7)); await ctx.close(); }
  { const S = ilk({ profile: { rem: { on: true }, widgetVar: T, noCelebrate: false, erkenMig: T, celebrated: [] } }); S.shots = [{ id: 's1', date: T, time: '09:00', dose: '2,5', site: null }]; S.daily[T] = { p: 0, w: 250, log: [] };
    const { p, ctx } = await ac(b, { S, zaman: gun(T, 2) + 'T10:00:00' });
    await p.waitForTimeout(800);
    const d = await p.evaluate(() => ({ ih: window.__hf.S.profile.ilkHafta, rz: (window.__hf.S.profile.badges || {}).erih, kart: !!document.querySelector('.ihk'), kut: !!document.querySelector('#celeb') }));
    ok('5/5: kart kayboluyor, "İlk hafta" rozeti kazanılıyor, kutlama çıkıyor', d.ih && d.rz && !d.kart && d.kut, d);
    await p.evaluate(() => { const b = document.querySelector('#cOk'); if (b) b.click(); }); await p.waitForTimeout(1200);
    ok('erken rozet kutlamasından sonra değerlendirme penceresi yok', (await p.evaluate(() => window.__bf.review)) === 0); await ctx.close(); }

  // 5) Erken rozetler: eski kullanıcıya sessizce
  { const S = uzun({ profile: { erkenMig: null, noCelebrate: false, celebrated: [] } }); delete S.profile.erkenMig;
    const { p, ctx } = await ac(b, { S, health: true }); await p.waitForTimeout(900);
    const d = await p.evaluate(() => ({ b: window.__hf.S.profile.badges || {}, c: window.__hf.S.profile.celebrated || [] }));
    ok('eski kullanıcı: "İlk adım" ve "7 gün kayıt" kazanıldı ama kutlanmış sayıldı', d.b.erad && d.b.er7 && d.c.includes('erad') && d.c.includes('er7'), d);
    ok('eski kullanıcı: erken rozet için kutlama yok', !(await p.evaluate(() => { const c = document.querySelector('#celeb'); return c && /İlk tartını|7 farklı günde|İlk iğneni/.test(c.textContent); })));
    await p.evaluate(() => { window.__hf.setTab('basari'); window.__hf.render(); });
    ok('Başarılar\'da "Başlangıç" grubu', (await metin(p, '#view')).includes('Başlangıç')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: Object.assign(ilk({ profile: { noCelebrate: false } }), {}), zaman: T + 'T10:00:00' }); await p.waitForTimeout(900);
    ok('yeni kullanıcı: "İlk adım" kutlaması', ((await metin(p, '#celeb')) || '').includes('İlk tartını girdin')); await ctx.close(); }

  // 6) Gün seçici
  { const { p, ctx, hatalar } = await ac(b, { S: uzun(), health: true });
    ok('bugün: başlık "Bugün", ileri ok pasif, "Bugüne dön" yok', (await metin(p, '.bkhd h2')) === 'Bugün' && await p.evaluate(() => document.querySelector('[data-gun="1"]').disabled) && !(await p.$('.bkdon')));
    ok('gelecek günler pasif', await p.evaluate(() => [...document.querySelectorAll('[data-gunsec]')].filter(x => x.dataset.gunsec > '2026-12-10').every(x => x.disabled)));
    await p.click('[data-gun="-1"]'); await p.waitForTimeout(300);
    ok('dün: başlık "Çarşamba, 9 Aralık", "Bugüne dön", farklı ton', (await metin(p, '.bkhd h2')) === 'Çarşamba, 9 Aralık' && !!(await p.$('.bkdon')) && !!(await p.$('#bkart.past')), await metin(p, '.bkhd h2'));
    await p.click('[data-bk="w"]'); await p.waitForTimeout(300); await p.click('[data-wv="500"]'); await p.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await p.waitForTimeout(500);
    const t1 = await metin(p, '.toast'); const su9 = await p.evaluate(() => window.__hf.S.daily['2026-12-09'].w);
    ok('dün su eklendi (2600 + 500), toast "9 Aralık\'a eklendi" ve "Geri al"', su9 === 3100 && t1.includes("9 Aralık'a eklendi") && t1.includes('Geri al'), [su9, t1]);
    ok('bugünün suyu değişmedi', (await p.evaluate(() => window.__hf.S.daily['2026-12-10'].w)) === 1600);
    await p.evaluate(() => [...document.querySelectorAll('.toast button')].find(x => x.textContent.includes('Geri al')).click()); await p.waitForTimeout(400);
    ok('geri al: dünkü su eski hâline döndü', (await p.evaluate(() => window.__hf.S.daily['2026-12-09'].w)) === 2600);
    await p.click('[data-bk="p"]'); await p.waitForTimeout(300); await p.fill('#p-in', '25'); await p.evaluate(() => document.querySelector('#pForm button').click()); await p.waitForTimeout(500);
    ok('dün protein eklendi', (await p.evaluate(() => window.__hf.S.daily['2026-12-09'].p)) === 175);
    // Günlük aynı günü gösteriyor, takviye o güne
    await p.click('.tab[data-tab="besin"]'); await p.waitForTimeout(400);
    ok('Günlük: aynı gün ve "Bugüne dön" bandı', (await metin(p, '.gpast')).includes('Çarşamba, 9 Aralık'));
    const sb = await p.$('[data-sc^="2026-12-09|"]'); if (sb) { await sb.click(); await p.waitForTimeout(300); }
    ok('Günlük: takviye seçili güne işlendi', await p.evaluate(() => Object.keys((window.__hf.S.suppLog || {})['2026-12-09'] || {}).length > 0));
    await p.click('.tab[data-tab="ozet"]'); await p.waitForTimeout(300);
    ok('sekme değişince seçili gün korunuyor', (await metin(p, '.bkhd h2')) === 'Çarşamba, 9 Aralık');
    // kilo ve iğne pencereleri seçili tarihle
    await p.click('[data-hz="weight"]'); await p.waitForTimeout(300);
    ok('Kilo penceresi seçili tarihle açılıyor', (await p.evaluate(() => document.querySelector('#wWhen [aria-checked="true"]').textContent)).includes('Dün'));
    await p.evaluate(() => window.__hf.closeSheet()); await p.waitForTimeout(200);
    // 7 gün önce: şeritte önceki hafta
    await p.evaluate(() => { window.__hf.setSel('2026-12-03'); window.__hf.render(); });
    ok('7 gün önce seçilebiliyor', (await metin(p, '.bkhd h2')) === 'Perşembe, 3 Aralık');
    await p.click('.bkdon'); await p.waitForTimeout(300);
    ok('"Bugüne dön"', (await metin(p, '.bkhd h2')) === 'Bugün');
    await p.evaluate(() => { window.__hf.setSel('2026-08-01'); window.__hf.render(); });
    ok('geri sınırı: en fazla 60 gün ya da kurulum günü', (await p.evaluate(() => window.__hf.GD())) === gun(T, -60), await p.evaluate(() => window.__hf.GD()));
    await p.reload(); await p.waitForSelector('#view'); await p.waitForTimeout(500);
    ok('uygulama yeniden açılınca bugüne dönüyor', (await metin(p, '.bkhd h2')) === 'Bugün');
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }

  // 7) Kart yuvası öncelikleri
  { const S = uzun(); S.sides = { [T]: { bulanti: 3 }, [gun(T, -1)]: { bulanti: 3 } }; S.profile.rem = { on: false }; delete S.profile.remHide;
    const { p, ctx } = await ac(b, { S, health: true });
    ok('güvenlik kartı her şeyden önce', (await metin(p, '#view .coach')).includes('Doktoruna') && !(await p.$('.remcta'))); await ctx.close(); }
  { const S = uzun(); S.profile.penLeft = 0; S.shots = [{ id: 's0', date: gun(T, -6), time: '09:00', dose: '5', site: 'Karın sol' }]; S.profile.rem = { on: false }; delete S.profile.remHide;
    const { p, ctx } = await ac(b, { S, health: true });
    ok('kalem bitti ve iğneye ≤2 gün: kalem kartı (hatırlatıcıdan önce)', (await metin(p, '#view')).includes('Kalem') && !(await p.$('.remcta'))); await ctx.close(); }
  { const S = uzun(); S.profile.rem = { on: false }; delete S.profile.remHide;
    const { p, ctx } = await ac(b, { S, health: true });
    ok('hatırlatıcı kapalı: "Hatırlatıcıları aç" kartı', !!(await p.$('.remcta'))); await ctx.close(); }

  // 8) Widget
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { rem: { on: true } } }), zaman: gun(T, 2) + 'T10:00:00', pinOk: true });
    ok('2. gün: widget kartı', (await metin(p, '.wgk')).includes('Su ve iğne gününü ana ekranında gör'));
    await p.click('[data-wgekle]'); await p.waitForTimeout(300);
    ok('Android: requestPin "bugun" widget\'ı', JSON.stringify(await p.evaluate(() => window.__bf.pin)) === '["bugun"]'); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { usesShots: false, rem: { on: true } } }), zaman: gun(T, 2) + 'T10:00:00', pinOk: false });
    await p.click('[data-wgekle]'); await p.waitForTimeout(300);
    ok('iğnesiz "su"; desteklenmiyorsa talimat', JSON.stringify(await p.evaluate(() => window.__bf.pin)) === '["su"]' && (await metin(p, '#sheetRoot')).includes('Widget')); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { rem: { on: true } } }), zaman: gun(T, 2) + 'T10:00:00', ios: true });
    await p.click('[data-wgekle]'); await p.waitForTimeout(300); ok('iPhone: talimat ve "Ekledim"', !!(await p.$('#wgEk')));
    await p.click('#wgEk'); await p.waitForTimeout(400); ok('"Ekledim" → widget maddesi tamam, kart kalkıyor', !!(await p.evaluate(() => window.__hf.S.profile.widgetVar)) && !(await p.$('.wgk'))); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: ilk({ profile: { rem: { on: true } } }), zaman: gun(T, 2) + 'T10:00:00', wcount: 1 }); await p.waitForTimeout(800);
    ok('Android: ana ekranda widget varsa madde kendiliğinden tamam', !!(await p.evaluate(() => window.__hf.S.profile.widgetVar))); await ctx.close(); }

  // 9) Hedef değiştirme, BMI, grafikler
  { const S9 = uzun(); for (let i = 1; i <= 12; i++) S9.weights.unshift({ id: 'e' + i, date: gun(T, -73 - i * 7), kg: 95.9 + i * 0.6, t: -i }); S9.profile.startWeight = 103.1; S9.shots = [];
    const { p, ctx } = await ac(b, { S: S9, health: true });
    await p.click('[data-hedef="p"]'); await p.waitForTimeout(300); await p.fill('#hd-v', '160'); await p.evaluate(() => document.querySelector('#fHd [type="submit"]').click()); await p.waitForTimeout(300);
    ok('hedefe dokununca değiştiriliyor (protein 160)', (await p.evaluate(() => window.__hf.S.profile.proteinGoal)) === 160 && (await metin(p, '[data-bk="p"]')).includes('160 g'));
    await p.click('.tab[data-tab="kilo"]'); await p.waitForTimeout(400);
    ok('Kilo: BMI satırı (boy var)', (await metin(p, '.bmis')).includes('Vücut kitle indeksi'));
    await p.evaluate(() => { localStorage.setItem('dd-chart', 'hafta'); }); await p.click('[data-chart="hafta"]'); await p.waitForTimeout(400);
    const n8 = await p.evaluate(() => document.querySelectorAll('#view svg.chart rect[opacity]').length);
    ok('Haftalık: varsayılan "Son 8" çubuk', n8 === 8 && !!(await p.$('[data-kbar="8"][aria-checked="true"]')), n8);
    await p.click('[data-kbar="all"]'); await p.waitForTimeout(400);
    const tum = await p.evaluate(() => ({ n: document.querySelectorAll('#view svg.chart rect[opacity]').length, deger: [...document.querySelectorAll('#view svg.chart text')].filter(t => /^[−+]/.test(t.textContent)).length, dikey: document.querySelectorAll('#view svg.chart text[transform*="rotate(-90)"]').length,
      kay: (e => e ? [e.scrollWidth > e.clientWidth, e.scrollLeft + e.clientWidth >= e.scrollWidth - 2] : null)(document.querySelector('#view .chsc')) }));
    ok('Haftalık "Tümü": tüm haftalar, her çubuğun değeri dikey yazılı', tum.n > 10 && tum.deger === tum.n && tum.dikey === tum.n, tum);
    ok('Haftalık "Tümü": sığmayınca yana kayar, son haftadan başlar', tum.n <= 14 ? tum.kay === null : JSON.stringify(tum.kay) === '[true,true]', tum); await ctx.close(); }
  { const { p, ctx } = await ac(b, { S: uzun({ profile: { heightCm: null } }), health: true });
    await p.click('.tab[data-tab="kilo"]'); await p.waitForTimeout(400);
    ok('Kilo: boy yoksa "Boyunu gir, BMI\'ni görelim"', (await metin(p, '.bmis')).includes("Boyunu gir")); await ctx.close(); }
  { const S = uzun(); S.weights[1].fat = 40; S.weights[S.weights.length - 1].fat = 30;
    const { p, ctx } = await ac(b, { S, health: true, abone: true }); await p.click('.tab[data-tab="kilo"]'); await p.waitForTimeout(500);
    const t = await p.evaluate(() => { const c = document.querySelector('#view .compa'); if (!c) return null; const r = c.getBoundingClientRect(); return { big: c.querySelector('.ca-big').textContent, bar: c.querySelectorAll('.ca-bar i').length, leg: [...c.querySelectorAll('.ca-leg b')].map(e => e.textContent), tasma: [...c.querySelectorAll('*')].some(e => { const q = e.getBoundingClientRect(); return q.right > r.right + 1 || q.left < r.left - 1; }) }; });
    ok('vücut kompozisyonu: verilen kilo, yağ/yağsız payı tek çubukta, taşma yok', t && /kg verdin/.test(t.big) && t.bar === 2 && t.leg.length === 2 && /%/.test(t.leg[0]) && !t.tasma, t); await ctx.close(); }

  // 10) Karanlık tema, 360 px, Plus abonesi
  for (const [ad, o] of [['karanlık', { koyu: 1 }], ['360 px', { w: 360 }], ['Plus abonesi', { abone: true }]]) {
    const { p, ctx, hatalar } = await ac(b, Object.assign({ S: uzun(), health: true }, o));
    if (o.koyu) await p.evaluate(() => { window.__hf.S.profile.theme = 'dark'; window.__hf.render(); });
    const tasma = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    ok(`${ad}: yatay taşma yok, hata yok`, !tasma && !hatalar.length, { tasma, hatalar });
    await ctx.close(); }

  await b.close();
  console.log(`\n${gecen} geçti, ${kalan} kaldı`);
  process.exit(kalan ? 1 : 0);
})();
