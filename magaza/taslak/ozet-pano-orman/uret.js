// Özet A · Pano, palet: Forest Green %60 · Old Cream %30 · Burnt Orange %10.
// Çalıştırma: node magaza/taslak/ozet-pano/uret.js <playwright modül yolu>  → magaza/taslak/ozet-pano/*.png
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = __dirname;

const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ev: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  gun: ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>'),
  tarti: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 9l1.5-1.5"/>'),
  igne: ic('<path d="M18 2l4 4M15 5l4 4M17 7l-9 9-4 1 1-4 9-9M7 13l4 4M2 22l3-3"/>'),
  ok: ic('<path d="M9 6l6 6-6 6"/>'),
  yaprak: ic('<path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/>'),
  ayar: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 15H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>'),
};
const head = css => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:#2A1E12;background:#0F4027}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}
.num{font-variant-numeric:tabular-nums}
svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 26px;font:600 15px Figtree;z-index:5}
.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:#0A2F1C;border-top:1px solid rgba(235,207,173,.12);display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px;z-index:5}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:rgba(235,207,173,.55)}.nav div svg{width:24px;height:24px}.nav .on{color:#EBCFAD}
.nav .pl{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:#F26A1E;color:#fff;display:grid;place-items:center;font:300 32px Figtree;box-shadow:0 10px 22px -8px rgba(242,106,30,.6)}
${css}</style></head><body><div class="ph">
<div class="stat"><span>9:41</span><span>●●● ▮</span></div>`;
const nav = `<div class="nav"><div class="on">${I.ev}Özet</div><div>${I.gun}Günlük</div><div><span class="pl">+</span></div><div>${I.tarti}Kilo</div><div>${I.igne}İğneler</div></div></div></body></html>`;
const ring = (p, c, bg, r = 22, w = 6) => { const L = 2 * Math.PI * r; return `<svg width="${2 * r + w}" height="${2 * r + w}" viewBox="0 0 ${2 * r + w} ${2 * r + w}"><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${w}"/><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L * p} ${L}" transform="rotate(-90 ${r + w / 2} ${r + w / 2})"/></svg>`; };
const spark = (w, h, c, fill) => { const pts = [96.2, 95.6, 95.1, 94.8, 94.1, 93.7, 93.2, 92.9, 92.3, 91.9, 91.6, 91.0, 90.7, 90.2, 89.8, 89.5, 89.1, 88.6]; const mn = 88, mx = 96.6;
  const xy = pts.map((v, i) => [i / (pts.length - 1) * w, (v - mn) / (mx - mn) * (h - 8) + 4].map(n => n.toFixed(1)));
  const yy = xy.map(([x, y]) => [x, (h - +y).toFixed(1)]); const d = yy.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${fill ? `<path d="${d}L${w} ${h}L0 ${h}Z" fill="${fill}"/>` : ''}<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${yy.at(-1)[0]}" cy="${yy.at(-1)[1]}" r="4.5" fill="${c}"/></svg>`; };

/* ---------- A · Pano: koyu kahraman + veri gösteren "bento" kutular ---------- */
const A = head(`
.stat{color:#fff}
.top{position:absolute;inset:0 0 auto 0;height:330px;background:radial-gradient(90% 70% at 100% 0%,#165A37 0%,transparent 60%),linear-gradient(170deg,#0F4027,#0A2F1C);border-radius:0 0 34px 34px}
.hd{position:absolute;top:54px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;color:#fff}
.hd .lg{display:flex;gap:8px;align-items:center;font:700 26px Outfit;letter-spacing:-.03em}.hd .lg svg{width:22px;height:22px;color:#EBCFAD}
.hd small{display:block;font:500 12.5px Figtree;color:rgba(255,255,255,.6);letter-spacing:0}
.hd .g{width:38px;height:38px;border-radius:13px;background:rgba(255,255,255,.1);color:#fff;display:grid;place-items:center}.hd .g svg{width:20px;height:20px}
.big{position:absolute;top:112px;left:22px;color:#fff}.big span{font:600 11.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#EBCFAD}
.big b{display:block;font:700 64px/1 Outfit;letter-spacing:-.05em;margin-top:6px}.big b small{font:500 22px Outfit;color:rgba(255,255,255,.6);letter-spacing:0;margin-left:4px}
.big em{font-style:normal;font-size:13.5px;color:rgba(255,255,255,.7)}
.goal{position:absolute;top:118px;right:22px;width:104px;text-align:center;color:#fff}
.goal .r{position:relative;width:96px;height:96px;margin:0 auto}.goal .r svg{position:absolute;inset:0}.goal .r div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Outfit}.goal .r div small{font:500 10.5px Figtree;color:rgba(255,255,255,.6)}
.sp{position:absolute;top:232px;left:0;right:0}
.chips{position:absolute;top:280px;left:22px;right:22px;display:flex;gap:6px}.chips span{font:600 12px Figtree;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:5px 10px}
.bento{position:absolute;top:350px;left:16px;right:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.t{background:#EBCFAD;border-radius:22px;padding:14px;box-shadow:0 14px 30px -20px rgba(0,0,0,.6);position:relative;overflow:hidden}
.t h4{margin:0;font:700 12px Figtree;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}
.t .go{position:absolute;top:12px;right:12px;width:18px;height:18px;color:rgba(15,64,39,.45)}
.t b{font:700 24px Outfit;letter-spacing:-.03em}.t b small{font:500 12.5px Figtree;color:#6B5640;letter-spacing:0}
.t p{margin:2px 0 0;font-size:12.5px;color:#6B5640}
.gun{grid-column:span 2;display:flex;align-items:center;gap:12px;--c:#0F4027}
.gun .rs{display:flex;gap:12px;margin-left:auto}.gun .rs div{position:relative;width:58px;text-align:center;font:600 11px Figtree;color:#6B5640}.gun .rs i{position:absolute;top:15px;left:0;right:0;font-size:20px}
.ig{--c:#0F4027}
.ne{--c:#F26A1E;background:#F26A1E;color:#fff}.ne h4,.ne p,.ne b{color:#fff!important}.ne .go{color:rgba(255,255,255,.7)!important}.ne .e{position:absolute;right:10px;bottom:8px;font-size:40px}
.ad{--c:#0F4027}.bs{--c:#0F4027}
.bar{height:6px;border-radius:9px;background:rgba(15,64,39,.12);margin-top:8px;overflow:hidden}.bar i{display:block;height:100%;border-radius:9px;background:#0F4027}`) + `
<div class="top"></div>
<div class="hd"><span class="lg">${I.yaprak}<span>Hafif<small>28 Kasım Cumartesi</small></span></span><span class="g">${I.ayar}</span></div>
<div class="big"><span>Başlangıçtan bu yana</span><b class="num">−7,6<small>kg</small></b><em>96,2 → <b style="display:inline;font:600 13.5px Figtree">88,6 kg</b> · 54 gün</em></div>
<div class="goal"><div class="r">${ring(.54, '#F26A1E', 'rgba(235,207,173,.16)', 42, 7)}<div class="num">%54<small>hedefe</small></div></div></div>
<div class="sp">${spark(390, 46, '#EBCFAD', 'rgba(235,207,173,.10)')}</div>
<div class="chips"><span>haftada −0,9 kg</span><span>hedef 82 kg</span><span style="background:#F26A1E;border-color:#F26A1E">~ Ocak sonu</span></div>
<div class="bento">
  <div class="t gun"><div><h4>Bugün</h4><b class="num">3 / 4</b><p>hedefin tamam</p></div>
    <div class="rs"><div>${ring(.67, '#0F4027', 'rgba(15,64,39,.12)')}<i class="e">🥚</i>Protein</div><div>${ring(.6, '#0F4027', 'rgba(15,64,39,.12)')}<i class="e">💧</i>Su</div><div>${ring(.83, '#0F4027', 'rgba(15,64,39,.12)')}<i class="e">👟</i>Adım</div></div></div>
  <div class="t ig"><h4>İğne</h4><span class="go">${I.ok}</span><b class="num">3 gün</b><p>Pazar 09:00 · karın sağ</p><div class="bar"><i style="width:57%"></i></div></div>
  <div class="t ne"><h4>Ne yesem?</h4><span class="go">${I.ok}</span><b style="font-size:17px;display:block;margin-top:4px;line-height:1.2">Tavuk şiş<br>ve bulgur</b><p>+38 g protein</p><i class="e">🍗</i></div>
  <div class="t ad"><h4>Adımlar</h4><span class="go">${I.ok}</span><b class="num">6.240</b><p>7.500 hedefin</p><div class="bar"><i style="width:83%"></i></div></div>
  <div class="t bs"><h4>Başarılar</h4><span class="go">${I.ok}</span><b class="num">12 <small>rozet</small></b><p>sıradaki: su 30 gün</p></div>
</div>` + nav;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const f = path.join(OUT, '_a.html'); fs.writeFileSync(f, A);
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, 'pano-orman.png') }); fs.unlinkSync(f);
  await b.close(); console.log('tamam');
})();
