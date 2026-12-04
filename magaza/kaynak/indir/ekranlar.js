// İndirme sayfası (magaza/indir/) için 3 ekran görüntüsü: Özet'teki kilo kartı, Bugün kartı, İğneler'deki döngü. tests/ios-demo.js örnek hesabı, 440 css px @2x, JPEG.
// Çalıştırma: node magaza/kaynak/indir/ekranlar.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '../../..'), OUT = path.join(ROOT, 'magaza/indir');
const tip = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/json' };
const s = http.createServer((q, a) => { const f = path.join(ROOT, 'www', decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); fs.readFile(f, (e, d) => { if (e) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'Content-Type': tip[path.extname(f)] || 'application/octet-stream' }); a.end(d); }); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch();
  const demo = fs.readFileSync(path.join(ROOT, 'tests/ios-demo.js'), 'utf8').split('/* Ekran gezintisi')[0];
  const p = await b.newPage({ viewport: { width: 440, height: 880 }, deviceScaleFactor: 2 });
  await p.addInitScript(() => { window.Capacitor = { getPlatform: () => 'ios', isNativePlatform: () => false }; });
  await p.addInitScript(demo);
  await p.goto(`http://127.0.0.1:${s.address().port}/index.html`); await p.waitForTimeout(2500);
  const gizleNav = () => p.addStyleTag({ content: 'nav.tabs,.tplus{display:none!important}' });
  await gizleNav(); await p.waitForTimeout(300);
  const kes = async (ad, fn, alt = 0) => { const r = await p.evaluate(fn); await p.screenshot({ path: path.join(OUT, ad + '.jpg'), type: 'jpeg', quality: 86, clip: { x: 0, y: Math.max(0, r.y - 14), width: 440, height: r.h + 22 - alt } }); };
  // Özet: kilo kartı (eğri ve hedef)
  await kes('ozet', () => { const e = document.querySelector('.hero') || [...document.querySelectorAll('.card')][0]; const r = e.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; });
  // Bugün kartı
  await kes('bugun', () => { const h = [...document.querySelectorAll('h2')].find(x => x.textContent.trim() === 'Bugün'); const e = h.closest('.card'); const r = e.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; });
  // İğneler: döngü kartının üst kısmı (kadran ve Evre / Döngü günü / Yeni iğne)
  await p.evaluate(() => document.querySelector('.tab[data-tab="igne"]').click()); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1200);
  await kes('igneler', () => { const st = [...document.querySelectorAll('*')].find(x => x.children.length === 0 && x.textContent.trim() === 'Yeni iğne'); let c = st; while (c && !c.classList.contains('card')) c = c.parentElement; const r = c.getBoundingClientRect(), b = st.parentElement.parentElement.getBoundingClientRect(); return { y: r.top + scrollY, h: b.bottom - r.top + 6 }; });
  await b.close(); s.close(); console.log('tamam');
});
