// Almanca / Fransızca / İspanyolca mağaza görselleri (Leicht / Léger / Ligero). tanitim-en.js ile aynı yerleşim;
// metinler r-<dil>.json'dan ({AD} = uygulama adı), "Bugün" kartı <dil>-bugun.png (uygulamadan kırpıldı).
// Play: 1080×1920 → magaza/<dil>/play · App Store 6,9": 1320×2868 → magaza/<dil>/ios
// Çalıştırma: node magaza/kaynak/aso/tanitim-dil.js   (tek dil: DIL=fr node …)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const T = require('./tanitim-2.js'), { Kk } = require('./kapak-alternatifleri-2.js');
const AD = { de: 'Leicht', fr: 'Léger', es: 'Ligero' };
const IOS_SAGLIK = { de: ['Automatisch aus Health Connect', 'Automatisch aus Apple Health'], fr: ['Automatiquement via Health Connect', 'Automatiquement via Santé'], es: ['Automáticamente desde Health Connect', 'Automáticamente desde Salud'] };
const ADLAR = ['01-intro', '02-meal-ideas', '03-shots-doses', '04-coach', '05-weight-path', '06-every-day', '07-progress', '08-report-privacy'];
const H = 2348, ek = (html, css) => html.replace('</style>', `html{zoom:${1320 / 1080}}.s{height:${H}px}${css}</style>`);
const IOSCSS = ['.top{margin-top:160px}.tl{margin-top:150px}', '.band{height:1060px}.t{top:180px}.plate{top:800px}.rows{top:1520px;gap:26px}', '.t{top:180px}.next{top:780px}.plan{top:1160px}.warn{top:1960px}',
  '.t{top:180px}.chat{top:820px;gap:80px}', '.t{top:180px}.cv{top:800px}.lbl{top:1250px!important}.eta{top:1250px}.wk{top:1480px}', '.band{height:900px}.t{top:180px}.tri{top:720px}.wh{top:1290px}.home{top:1350px!important;height:auto!important}',
  '.t{top:180px}.pol{top:800px}.p2{top:840px}.lock{top:1440px}.ex{top:1620px}', '.band{height:1160px}.t{top:180px}.doc{top:720px}.tag{top:760px}.tr{top:1680px}'];
function cevir(h, dil) {
  const R = JSON.parse(fs.readFileSync(path.join(__dirname, `r-${dil}.json`), 'utf8')).map(([a, b]) => [a, b.split('{AD}').join(AD[dil])]);
  for (const [a, b] of R) h = h.split(a).join(b);
  const BUGUN = `file://${__dirname}/${dil}-bugun.png`;
  h = h.replace(/<div class="home">[\s\S]*?<\/div><\/div>/, `<div class="home"><img src="${BUGUN}" alt=""></div></div>`)
       .replace('</style>', '.home{display:flex!important;align-items:center;justify-content:center;padding:40px!important}.home img{width:auto!important;max-width:100%!important;max-height:100%!important;height:auto!important;border-radius:40px;filter:drop-shadow(0 18px 24px rgba(11,40,36,.35))}</style>');
  const metin = h.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const kalan = metin.match(/[^\s]*[ğışİŞĞı][^\s]*/g);   // yalnız Türkçeye özgü harfler (ö/ü/ç diğer dillerde de var)
  if (kalan) console.log(dil, 'Türkçe kalan:', [...new Set(kalan)].join(' | '));
  if (/Hafif|Light\b/.test(metin)) console.log(dil, 'eski ad kaldı');
  return h;
}
(async () => {
  const diller = process.env.DIL ? process.env.DIL.split(',') : ['de', 'fr', 'es'];
  const b = await chromium.launch();
  for (const dil of diller) {
    const PLAY = [Kk, T.s02, T.s03, T.s04, T.s05, T.s06, T.s07, T.s08].map((h, i) => [ADLAR[i], cevir(h, dil)]);
    const IOS = PLAY.map(([a, h], i) => [a, ek(i === 5 ? h.split(IOS_SAGLIK[dil][0]).join(IOS_SAGLIK[dil][1]) : h, IOSCSS[i])]);
    for (const [dir, L, w, hh] of [['play', PLAY, 1080, 1920], ['ios', IOS, 1320, 2868]]) {
      const OUT = path.join(ROOT, 'magaza', dil, dir); fs.mkdirSync(OUT, { recursive: true });
      const p = await b.newPage({ viewport: { width: w, height: hh } });
      for (const [ad, html] of L) { const f = path.join(OUT, `_${ad}.html`); fs.writeFileSync(f, html);
        await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
        const tasan = await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible' || e.getBoundingClientRect().right > innerWidth + 1).map(e => e.className || e.tagName).slice(0, 5));
        if (tasan.length) console.log(dil, dir, ad, 'taşma?', tasan.join(','));
        await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f); }
      await p.close();
    }
  }
  await b.close(); console.log('tamam');
})();
