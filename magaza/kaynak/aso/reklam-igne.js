// Google Ads "GLP-1 / İğne" reklam grubu görselleri: kare 1200×1200, dikey 1200×1500, yatay 1200×628. Çıktı: magaza/reklam/igne-*.png
// her-sey-* / ne-yesem-* ile aynı dil (koyu zümrüt zemin, nane vurgu, Hafif logosu); içinde gerçek uygulama ekranları (tests/ios-demo.js örnek hesabı).
// Telefonda İğneler sekmesi (döngü, evre, yeni iğneye kalan gün); yanında Özet'teki "Sıradaki iğne" kutusu, "İğne ekle"deki bölge önerisi ve "İğne geçmişi".
// Reklam kuralı: ilaç markası yok, kilo vaadi yok (geçmişteki kilo farkı ve açıklaması gizlenir).
// Çalıştırma: node magaza/kaynak/aso/reklam-igne.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const ROOT = path.resolve(__dirname, '../../..'), OUT = path.join(ROOT, 'magaza/reklam'), HAM = fs.mkdtempSync(path.join(os.tmpdir(), 'igne-ham-'));
const Z = '#0B3B33', N = '#9FF0D6';
const BOY = { kare: [1200, 1200], dikey: [1200, 1500], yatay: [1200, 628] };

const tip = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/json' };
const sunucu = () => new Promise(r => { const s = http.createServer((q, a) => { const f = path.join(ROOT, 'www', decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); fs.readFile(f, (e, d) => { if (e) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'Content-Type': tip[path.extname(f)] || 'application/octet-stream' }); a.end(d); }); }).listen(0, '127.0.0.1', () => r(s)); });

/* --- 1. Ham ekranlar (440×956 @3x) --- */
async function hamCek(b, port) {
  const demo = fs.readFileSync(path.join(ROOT, 'tests/ios-demo.js'), 'utf8').split('/* Ekran gezintisi')[0];
  const p = await b.newPage({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 });
  await p.addInitScript(() => { window.Capacitor = { getPlatform: () => 'ios', isNativePlatform: () => false }; });
  await p.addInitScript(demo);
  await p.goto(`http://127.0.0.1:${port}/index.html`); await p.waitForTimeout(2500);
  // Özet: "Sıradaki iğne" kutusu (yanındaki rozet yarısı gizli)
  await p.evaluate(() => { const b = document.querySelector('.sqb'), c = b.closest('.card'); [...c.children].forEach(x => { if (x !== b) x.style.display = 'none'; }); c.style.display = 'inline-block'; c.style.width = 'auto'; c.style.alignSelf = 'flex-start'; c.style.justifySelf = 'start'; c.style.maxWidth = 'max-content'; b.style.width = 'auto'; c.style.paddingRight = '34px'; });
  await p.waitForTimeout(200); await (await p.evaluateHandle(() => document.querySelector('.sqb').closest('.card'))).asElement().screenshot({ path: HAM + '/sirada.png' });
  // İğneler: geçmiş kartı, kilo farkı ve açıklaması gizli, ilk 4 iğne
  await p.click('.tab[data-tab="igne"]'); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1200);
  await p.screenshot({ path: HAM + '/igne.png' });
  await p.addStyleTag({ content: '.dosed .muted,.dosed summary em,.dchip{display:none!important}.hlist .hrow:nth-child(n+5){display:none!important}' });
  await p.waitForTimeout(200);
  await (await p.evaluateHandle(() => [...document.querySelectorAll('h2')].find(x => x.textContent === 'İğne geçmişi').closest('.card'))).asElement().screenshot({ path: HAM + '/gecmis.png' });
  // + → İğne: doz ve bölge önerisi
  await p.evaluate(() => scrollTo(0, 0)); await p.click('#navPlus'); await p.waitForTimeout(600); await p.click('[data-q="s"]'); await p.waitForTimeout(1200);
  await (await p.$('.sitebox')).screenshot({ path: HAM + '/bolge.png' });
  await p.close();
}

/* --- 2. Görseller --- */
const leaf = s => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="${N}" stroke-width="1.8" stroke-linecap="round"><path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/></svg>`;
// telefon 1010 px genişliğinde kurulur, k ile ölçeklenir
const tel = (x, y, k) => `<div class="telk" style="left:${x}px;top:${y}px;transform:scale(${k})"><div class="tel"><div class="ekr"><div class="ada"></div><div class="durum"><span>9:41</span><span class="ik"><b></b><i></i></span></div><img src="file://${HAM}/igne.png"></div></div></div>`;
// uygulama kartı (3x ekran görüntüsü); genişlik w
// kartın css genişliği PNG başlığından (3x); köşe 22 css px orantılı
const cssW = img => fs.readFileSync(path.join(HAM, img)).readUInt32BE(16) / 3;
const kart = (img, x, y, w, ek = '') => `<img class="kart" src="file://${HAM}/${img}" style="left:${x}px;top:${y}px;width:${w}px;border-radius:${w / cssW(img) * 22}px;${ek}">`;

// bölge önerisi: "İğne ekle" penceresindeki parça, beyaz kart içinde (404 css px genişlik)
const bolge = (x, y, w) => { const o = w / 440; return `<div class="kart bk" style="left:${x}px;top:${y}px;width:${w}px;padding:${18 * o}px;border-radius:${22 * o}px"><small style="font-size:${12 * o}px;margin:0 0 ${10 * o}px ${2 * o}px">BÖLGE ÖNERİSİ</small><img src="file://${HAM}/bolge.png" style="width:100%"></div>`; };
const html = boy => {
  const [W, H] = BOY[boy], y = boy === 'yatay', k = boy === 'kare';
  const hs = y ? 60 : k ? 84 : 100, pd = y ? 64 : 90;
  let govde;
  if (y) govde = tel(790, 36, 0.37) + kart('sirada.png', 480, 380, 330, 'z-index:6');
  else if (k) govde = tel(690, 470, 0.47) + kart('sirada.png', 90, 500, 360) + bolge(60, 680, 600);
  else govde = tel(690, 560, 0.48) + kart('sirada.png', 90, 560, 380) + bolge(60, 750, 560) + kart('gecmis.png', 110, 1125, 440);
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}.s{width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:Figtree,sans-serif;color:#fff;
background:radial-gradient(${y ? '55% 100%' : '90% 55%'} at 100% 0%,#1F8A70 0%,transparent 65%),${Z}}
.lg{display:flex;align-items:center;gap:12px;font:700 ${y ? 36 : 44}px Outfit}
h1{margin:${y ? 26 : 40}px 0 0;font:700 ${hs}px/1.03 Outfit;letter-spacing:-.035em}h1 em{font-style:normal;color:${N}}
.sub{margin-top:${y ? 18 : 26}px;font:500 ${y ? 24 : 34}px/1.35 Figtree;color:rgba(255,255,255,.75)}
.l{position:absolute;left:${pd}px;top:${y ? 56 : pd}px;${y ? 'width:520px' : `right:${pd}px`}}
.telk{position:absolute;transform-origin:0 0;z-index:2}
.tel{width:1010px;height:2300px;border-radius:150px;background:#0A1411;padding:24px;box-shadow:0 80px 160px -50px rgba(0,0,0,.8),inset 0 0 0 4px #3B4A45}
.ekr{position:relative;width:962px;height:2252px;border-radius:128px;overflow:hidden;background:#F3F6F4}
.ekr img{position:absolute;left:0;top:118px;width:962px}
.durum{position:absolute;left:0;right:0;top:0;height:118px;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:16px 92px 0;font:600 40px Figtree;color:#0B2420;background:#F3F6F4}
.ada{position:absolute;left:50%;top:30px;width:290px;height:84px;margin-left:-145px;border-radius:50px;background:#000;z-index:3}
.ik{display:flex;gap:12px;align-items:center}.ik i{display:block;width:44px;height:26px;border:3px solid currentColor;border-radius:9px;position:relative}.ik i:after{content:"";position:absolute;inset:3px;right:9px;background:currentColor;border-radius:4px}
.ik b{display:block;width:40px;height:26px;background:linear-gradient(90deg,currentColor 0 20%,transparent 20% 27%,currentColor 27% 47%,transparent 47% 54%,currentColor 54% 74%,transparent 74% 81%,currentColor 81%);clip-path:polygon(0 100%,100% 0,100% 100%)}
.kart{position:absolute;z-index:4;display:block;box-shadow:0 40px 70px -30px rgba(0,0,0,.65)}.bk{background:#fff}.bk small{display:block;font-family:Figtree;font-weight:700;letter-spacing:.12em;color:#5F726C}.bk img{display:block}
</style></head><body><div class="s">
<div class="l"><div class="lg">${leaf(y ? 40 : 50)}Hafif</div><h1>İğne günün<br><em>hep aklında.</em></h1><div class="sub">Doz, bölge ve yan etkiler tek yerde.</div></div>
${govde}</div></body></html>`;
};

(async () => {
  const b = await chromium.launch(), s = await sunucu();
  await hamCek(b, s.address().port); s.close();
  for (const boy of Object.keys(BOY)) {
    const [W, H] = BOY[boy]; const p = await b.newPage({ viewport: { width: W, height: H } });
    const f = path.join(HAM, `_${boy}.html`); fs.writeFileSync(f, html(boy));
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(OUT, `igne-${boy}-${W}x${H}.png`) }); await p.close();
  }
  await b.close(); fs.rmSync(HAM, { recursive: true, force: true }); console.log('tamam');
})();
