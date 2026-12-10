// Koç kartı (şablon 2): üstte veri görseli, birden fazla kartta yatay kaydırmalı deste; ×, noktalar, koyu tema, İngilizce, 320 px.
// Çalıştırma: node tests/koc-deste.js [playwright modül yolu] [ekran görüntüsü klasörü]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-koc.html'), URL_ = 'file://' + KOPYA;
fs.cpSync(path.join(ROOT, 'www/img'), path.join(os.tmpdir(), 'img'), { recursive: true });
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,get S(){return S},get I18(){return I18}};\n' + h.slice(son)); }
let gecen = 0, kalan = 0;
const ok = (ad, k, d) => { k ? gecen++ : kalan++; console.log(k ? '✓' : '✗', ad, !k && d !== undefined ? '→ ' + JSON.stringify(d).slice(0, 300) : ''); };
const GIT = process.argv[3] || (os.tmpdir() + '/');
const T0 = '2026-12-10';
const add = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
function hesap() {
  const daily = {}; for (let i = 1; i <= 5; i++) daily[add(T0, -i)] = { w: 2600, p: 100, log: [] };
  daily[T0] = { w: 900, p: 30, log: [] };
  const weights = []; [[-20, 92], [-16, 91.4], [-12, 90.6], [-8, 90.1], [-4, 89.5], [-1, 89.2]].forEach(([d, kg], i) => weights.push({ id: 'w' + i, date: add(T0, d), kg, t: i }));
  return { profile: { startWeight: 92, goalWeight: 80, heightCm: 170, intervalDays: 7, onboarded: true, disclaimer: '2026-11-01', since: '2026-11-01', proteinGoal: 110, waterGoal: 2500,
      noCelebrate: true, trialEndSeen: '2026-11-01', rem: { on: true, water: true, prot: true }, remHide: 1, ilkHafta: '2026-11-01', erkenMig: '2026-11-01', usesShots: true, sayimNotu: 1, wgKartX: 1, weekSeen: add(T0, -10) },
    weights, shots: [{ id: 's1', date: add(T0, -6), time: '09:00', dose: '2,5', site: 'Karın sol', note: null }], daily, steps: {} };
}
async function ac(b, { w = 393, en = false, koyu = false } = {}) {
  const ctx = await b.newContext({ locale: en ? 'en-US' : 'tr-TR', viewport: { width: w, height: 900 }, deviceScaleFactor: 2, colorScheme: koyu ? 'dark' : 'light' });
  const p = await ctx.newPage(); const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  await p.route('https://**/*', r => r.fulfill({ status: 204, body: '' }));
  await p.clock.setFixedTime(new Date(T0 + 'T17:30:00'));
  await p.addInitScript(({ S, en, koyu }) => { if (!localStorage.getItem('doz-defteri')) { localStorage.setItem('doz-defteri', JSON.stringify(S)); localStorage.setItem('hf-lang', en ? 'en' : 'tr'); if (koyu) localStorage.setItem('hf-tema', 'dark'); } }, { S: hesap(), en, koyu });
  await p.goto(URL_); await p.waitForSelector('#view', { state: 'attached' }); await p.waitForTimeout(900);
  return { p, ctx, hatalar };
}
(async () => { const b = await chromium.launch();
  { const { p, ctx, hatalar } = await ac(b);
    const ids = await p.$$eval('.cd-tr > .coach', a => a.map(e => e.dataset.coach));
    ok('birden fazla kart → deste', ids.length >= 2, ids);
    ok('noktalar kart sayısı kadar', (await p.$$eval('.cd-dots i', a => a.length)) === ids.length);
    ok('her kartta üst görsel', (await p.$$eval('.cd-tr .coach-vis', a => a.length)) === ids.length);
    ok('protein halkası 30 g / 110 g', /30 g.*110 g/.test(await p.textContent('[data-coach="protein"] .cv-ring')));
    ok('ilk kart dışındakiler soluk', await p.$$eval('.cd-tr > .coach', a => !a[0].classList.contains('off') && a.slice(1).every(e => e.classList.contains('off'))));
    ok('kart genişliği bir sonrakini gösteriyor', await p.$eval('.cd-tr', t => t.children[1].getBoundingClientRect().left < t.getBoundingClientRect().right));
    await p.screenshot({ path: GIT + 'koc-acik.png', fullPage: false, clip: await p.$eval('.cdeck', e => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top - 12), width: innerWidth, height: r.height + 24 }; }) });
    await p.$eval('.cd-tr', t => { t.scrollLeft = t.children[1].offsetLeft - t.children[0].offsetLeft; }); await p.waitForTimeout(300);
    ok('kaydırınca ikinci nokta etkin', await p.$$eval('.cd-dots i', a => a[1].classList.contains('on') && !a[0].classList.contains('on')));
    const ilk = ids[0]; await p.click(`.cd-tr [data-coach="${ilk}"] .coach-x`); await p.waitForTimeout(400);
    ok('× ilk kartı bugünlük kapatır', !(await p.$(`[data-coach="${ilk}"]`)) && (await p.evaluate(() => window.__hf.S.coach.x)).includes(ilk));
    ok('sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  { const { p, ctx, hatalar } = await ac(b, { koyu: true });
    await p.$eval('.cdeck', e => e.scrollIntoView({ block: 'center' }));
    await p.screenshot({ path: GIT + 'koc-koyu.png', clip: await p.$eval('.cdeck', e => { const r = e.getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top - 12), width: innerWidth, height: r.height + 24 }; }) });
    ok('koyu tema: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  { const { p, ctx, hatalar } = await ac(b, { en: true, w: 320 });
    await p.$eval('.cdeck', e => e.scrollIntoView({ block: 'center' }));
    const eksik = await p.evaluate(() => [...(window.__hf.I18.miss || [])]); ok('İngilizce: eksik çeviri yok', !eksik.length, eksik);
    const tr = await p.$eval('.cdeck', e => e.innerText); ok('İngilizce: Türkçe harf kalmadı', !/[çğışöüÇĞİŞÖÜ]/.test(tr), tr.match(/.{0,20}[çğışöüÇĞİŞÖÜ].{0,20}/));
    ok('320 px: yatay taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await p.evaluate(() => [document.documentElement.scrollWidth, [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.cd-tr')).slice(0, 6).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right))]));
    await p.screenshot({ path: GIT + 'koc-en-320.png', clip: await p.$eval('.cdeck', e => { const r = e.getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top - 12), width: innerWidth, height: r.height + 24 }; }) });
    ok('İngilizce: sayfa hatası yok', !hatalar.length, hatalar); await ctx.close(); }
  await b.close(); console.log(`\n${gecen} geçti, ${kalan} kaldı`); process.exit(kalan ? 1 : 0);
})();
