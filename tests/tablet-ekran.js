// Tablet ekran görüntüleri: Özet, Günlük, Kilo, İğneler, ödeme, kurulum — dikey ve yatay.
// Çalıştırma: node tests/tablet-ekran.js <çıktı klasörü> [genişlik dikey] ; tarayıcıda www/index.html, sahte Capacitor.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-tablet.html');
const CIKTI = path.resolve(process.argv[2] || 'tablet-cikti'); fs.mkdirSync(CIKTI, { recursive: true });
{ let h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8');
  if (process.env.EKCSS) { const i = h.indexOf('</style>', 1000); h = h.slice(0, i) + fs.readFileSync(process.env.EKCSS, 'utf8') + h.slice(i); }   // önerilen CSS'i dene
  const son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,openPaywall,setTab(t){tab=t}};\n' + h.slice(son)); }
const kaynak = fs.readFileSync(path.join(__dirname, 'asama2.js'), 'utf8');
// asama2.js'teki sahte() ve uzun() yardımcılarını aynen kullan
const al = ad => { const i = kaynak.indexOf('function ' + ad + '('); let d = 0, j = kaynak.indexOf(') {', i) + 2; for (; j < kaynak.length; j++) { if (kaynak[j] === '{') d++; else if (kaynak[j] === '}' && --d === 0) break; } return kaynak.slice(i, j + 1); };
const T = '2026-12-10', gun = (z, n) => { const x = new Date(z); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const sahte = eval('(' + al('sahte') + ')'), uzun = eval('(' + al('uzun') + ')');
const BOY = [['dikey', 800, 1280], ['yatay', 1280, 800]];
(async () => {
  const b = await chromium.launch();
  for (const [yon, w, h] of BOY) {
    for (const koyu of [false]) {
      const ctx = await b.newContext({ locale: 'tr-TR', viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: koyu ? 'dark' : 'light' });
      const yap = async (S) => { const p = await ctx.newPage(); await p.clock.setFixedTime(new Date(T + 'T20:41:00'));
        await p.addInitScript(S => { localStorage.clear(); if (S) localStorage.setItem('doz-defteri', JSON.stringify(S)); }, S || null);
        await p.addInitScript(sahte, { health: true }); await p.goto('file://' + KOPYA); await p.waitForSelector('#view', { state: 'attached' });
        await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(800); return p; };
      const p = await yap(uzun());
      for (const [t, ad] of [['ozet', '1-ozet'], ['besin', '2-gunluk'], ['kilo', '3-kilo'], ['igne', '4-igneler']]) {
        await p.evaluate(t => { __hf.setTab(t); __hf.render(); scrollTo(0, 0); }, t); await p.waitForTimeout(400);
        await p.screenshot({ path: path.join(CIKTI, `${yon}-${ad}.png`) });
      }
      await p.evaluate(() => __hf.openPaywall('ayarlar')); await p.waitForTimeout(600);
      await p.screenshot({ path: path.join(CIKTI, `${yon}-5-odeme.png`) });
      const q = await yap(null); await q.waitForTimeout(400);
      await q.screenshot({ path: path.join(CIKTI, `${yon}-6-kurulum.png`) });
      await ctx.close();
    }
  }
  await b.close(); console.log('tamam', CIKTI);
})();
