// Özet: yeni palet (Deep Emerald %60 · Lilac Mist %30 · Volt Yellow %10) ile 3 seçenek.
// 1 · Gece (tam zümrüt, haftalık sütunlar, lila alt panel)  2 · Lila (lila kahraman kart, merdiven çizgi, zümrütte yapılacaklar)
// 3 · Akış (zümrüt halka, altta günün zaman çizgisi)
// Çalıştırma: node magaza/taslak/ozet-palet/uret.js <playwright modül yolu>
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = __dirname;
const Z = '#06392C', Z2 = '#0A4A3A', Z3 = '#0E5A47', L = '#CDB9FF', L2 = '#E6DCFF', V = '#E6FF3A';
const ic = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ev: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  gun: ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>'),
  tarti: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 9l1.5-1.5"/>'),
  igne: ic('<path d="M18 2l4 4M15 5l4 4M17 7l-9 9-4 1 1-4 9-9M7 13l4 4M2 22l3-3"/>'),
  yaprak: ic('<path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/>'),
  ayar: ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  sag: ic('<path d="M9 6l6 6-6 6"/>', 2), tik: ic('<path d="M5 12l5 5 9-10"/>', 2.6),
};
const head = (css, bg) => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:#fff;background:${bg}}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}.n{font-variant-numeric:tabular-nums}svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font:600 15px Figtree;z-index:4}
.hd{position:absolute;top:52px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;z-index:4}
.hd .lg{display:flex;align-items:center;gap:8px;font:700 23px Outfit;letter-spacing:-.03em}.hd .lg svg{width:20px;height:20px;color:${L}}
.hd .rt{display:flex;align-items:center;gap:12px;font:500 13px Figtree;opacity:.85}
.hd .g{width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,.1);display:grid;place-items:center}.hd .g svg{width:18px;height:18px}
.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:${Z};border-top:1px solid rgba(205,185,255,.14);display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px;z-index:4}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:rgba(205,185,255,.6)}.nav div svg{width:24px;height:24px}.nav .on{color:${L}}
.nav .pl{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:${V};color:${Z};display:grid;place-items:center;font:400 32px Figtree;box-shadow:0 10px 22px -8px rgba(230,255,58,.5)}
${css}</style></head><body><div class="ph"><div class="stat"><span>20:41</span><span>●●● ▮</span></div>`;
const hd = (renk = '#fff') => `<div class="hd" style="color:${renk}"><span class="lg">${I.yaprak}Hafif</span><span class="rt">28 Kasım<span class="g">${I.ayar}</span></span></div>`;
const nav = `<div class="nav"><div class="on">${I.ev}Özet</div><div>${I.gun}Günlük</div><div><span class="pl">+</span></div><div>${I.tarti}Kilo</div><div>${I.igne}İğneler</div></div></div></body></html>`;
const HAFTA = [2.7, 2.8, 1.6, 1.5, 1.9, 0.8, 1.7, 1.0, 0.9];

/* ---------- 1 · Gece: tamamen zümrüt; dev rakam, haftalık sütunlar; altta lila panel ---------- */
const S1 = head(`
.glow{position:absolute;inset:-80px -60px auto auto;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(205,185,255,.22),transparent 65%)}
.k{position:absolute;left:24px;top:108px}.k span{font:600 12px Figtree;letter-spacing:.12em;text-transform:uppercase;color:${L}}
.k b{display:block;font:700 104px/.9 Outfit;letter-spacing:-.06em;margin-top:10px}.k b small{font:500 28px Outfit;letter-spacing:0;color:rgba(255,255,255,.5);margin-left:4px}
.k em{display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-style:normal;font-size:15px;color:rgba(255,255,255,.75)}
.k em i{font-style:normal;background:${V};color:${Z};font:700 13px Figtree;border-radius:99px;padding:4px 10px}
.bars{position:absolute;left:24px;right:24px;top:312px;height:110px;display:flex;align-items:flex-end;gap:8px}
.bars div{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}
.bars u{display:block;width:100%;border-radius:8px 8px 4px 4px;background:rgba(205,185,255,.35)}.bars div.son u{background:${V}}
.bars span{font:600 10.5px Figtree;color:rgba(255,255,255,.45)}
.bl{position:absolute;left:24px;right:24px;top:436px;display:flex;justify-content:space-between;font:600 12.5px Figtree;color:rgba(255,255,255,.6)}.bl b{color:#fff}
.sheet{position:absolute;left:0;right:0;top:478px;bottom:0;background:${L};border-radius:32px 32px 0 0;padding:22px 20px;color:${Z}}
.sheet h3{margin:0 0 12px;font:700 13px Figtree;letter-spacing:.1em;text-transform:uppercase;opacity:.7}
.pill{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.55);border-radius:18px;padding:11px 14px;margin-bottom:8px}
.pill .v{font:700 20px Outfit;letter-spacing:-.02em;min-width:84px}.pill .v small{font:500 12px Figtree;opacity:.6;letter-spacing:0}
.pill .tr{flex:1;height:8px;border-radius:9px;background:rgba(6,57,44,.12);overflow:hidden}.pill .tr i{display:block;height:100%;border-radius:9px;background:${Z}}
.pill .l{font:600 13px Figtree;width:56px;text-align:right}
.nx{display:flex;align-items:center;gap:10px;margin-top:12px;font:600 14px Figtree}.nx span{background:${Z};color:#fff;border-radius:99px;padding:8px 14px}.nx svg{width:16px;height:16px}`, Z) + `<div class="glow"></div>` + hd() + `
<div class="k"><span>54 günde verdiğin</span><b class="n">−7,6<small>kg</small></b><em>Şimdi 88,6 kg <i>Ocak sonu hedefte</i></em></div>
<div class="bars">${HAFTA.map((h, i) => `<div class="${i === HAFTA.length - 1 ? 'son' : ''}"><u style="height:${h / 2.8 * 82}px"></u><span>${i + 1}.</span></div>`).join('')}</div>
<div class="bl"><span>Haftalık verilen kilo</span><span>bu hafta <b>−0,9</b></span></div>
<div class="sheet"><h3>Bugün</h3>
 <div class="pill"><span class="v n">74<small> / 110 g</small></span><span class="tr"><i style="width:67%"></i></span><span class="l">Protein</span></div>
 <div class="pill"><span class="v n">1,5<small> / 2,5 L</small></span><span class="tr"><i style="width:60%"></i></span><span class="l">Su</span></div>
 <div class="pill"><span class="v n">6.240</span><span class="tr"><i style="width:83%"></i></span><span class="l">Adım</span></div>
 <div class="nx"><span>İğne · Pazar</span><span>Ne yesem? · tavuk şiş</span></div></div>` + nav;

/* ---------- 2 · Lila: zümrüt zeminde büyük lila kart (merdiven çizgi); altta yapılacaklar listesi ---------- */
const merdiven = (w, h) => { const v = [96.2, 93.5, 90.7, 89.1, 87.6, 86.1, 84.2, 82.9, 82], m = 82, M = 96.2;
  /* geçmiş haftalar ve kalan yol: dolu basamaklar geçmiş, kesikli basamaklar tahmin */
  const gec = [96.2, 95.1, 93.7, 92.3, 91.6, 90.7, 89.8, 89.1, 88.6], n = 14, sx = w / n, y = k => 8 + (M - k) / (M - m) * (h - 16);
  let d = `M0 ${y(gec[0])}`; gec.forEach((k, i) => { if (i) d += `V${y(k).toFixed(1)}`; d += `H${((i + 1) * sx).toFixed(1)}`; });
  let t = `M${(gec.length * sx).toFixed(1)} ${y(88.6)}`; [87.7, 86.8, 85.9, 85, 84.1].forEach((k, j) => { t += `V${y(k).toFixed(1)}H${((gec.length + j + 1) * sx).toFixed(1)}`; });
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><line x1="0" x2="${w}" y1="${y(82)}" y2="${y(82)}" stroke="${Z}" stroke-opacity=".25" stroke-dasharray="3 5"/><path d="${t}" fill="none" stroke="${Z}" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="5 6"/><path d="${d}" fill="none" stroke="${Z}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="${gec.length * sx}" cy="${y(88.6)}" r="9" fill="${V}" stroke="${Z}" stroke-width="3"/></svg>`; };
const S2 = head(`
.card{position:absolute;top:104px;left:14px;right:14px;height:366px;border-radius:34px;background:linear-gradient(170deg,${L2},${L});color:${Z};overflow:hidden}
.card .k{position:absolute;left:24px;top:24px}.card .k span{font:700 12px Figtree;letter-spacing:.12em;text-transform:uppercase;opacity:.6}
.card .k b{display:block;font:700 92px/.92 Outfit;letter-spacing:-.06em;margin-top:8px}.card .k b small{font:500 26px Outfit;letter-spacing:0;opacity:.5;margin-left:3px}
.card .gl{position:absolute;right:20px;top:26px;text-align:right}.card .gl b{display:block;font:700 26px Outfit;letter-spacing:-.02em}.card .gl small{font:600 12px Figtree;opacity:.6}
.card .st{position:absolute;left:22px;right:22px;top:168px}
.card .lb{position:absolute;left:24px;right:24px;bottom:20px;display:flex;justify-content:space-between;align-items:center;font:600 13px Figtree}
.card .lb span{white-space:nowrap;background:${Z};color:#fff;border-radius:99px;padding:7px 12px}.card .lb em{font-style:normal;opacity:.65}
.list{position:absolute;top:488px;left:22px;right:22px}
.list h3{margin:0 0 6px;display:flex;justify-content:space-between;font:700 13px Figtree;letter-spacing:.1em;text-transform:uppercase;color:${L}}.list h3 small{letter-spacing:0;text-transform:none;font-weight:600;color:rgba(255,255,255,.6)}
.it{display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid rgba(205,185,255,.14)}
.it .c{width:26px;height:26px;border-radius:50%;border:2px solid rgba(205,185,255,.5);display:grid;place-items:center;flex:none}.it.ok .c{background:${V};border-color:${V};color:${Z}}.it .c svg{width:14px;height:14px}
.it .tx{flex:1}.it b{display:block;font:600 15.5px Figtree}.it.ok b{color:rgba(255,255,255,.55);text-decoration:line-through;text-decoration-color:rgba(255,255,255,.3)}.it small{font-size:12.5px;color:rgba(255,255,255,.55)}
.it .v{font:700 14px Figtree;color:${L}}`, Z) + hd() + `
<div class="card"><div class="k"><span>54 günde</span><b class="n">−7,6<small>kg</small></b></div><div class="gl"><b class="n">88,6</b><small>şimdi · hedef 82</small></div>
 <div class="st">${merdiven(332, 140)}</div>
 <div class="lb"><span>Hedefe 6,6 kg</span><em>bu hızla Ocak sonu</em></div></div>
<div class="list"><h3>Bugün yapılacaklar<small>2 / 5</small></h3>
 <div class="it ok"><span class="c">${I.tik}</span><span class="tx"><b>Sabah tartısı</b></span><span class="v n">88,6</span></div>
 <div class="it ok"><span class="c">${I.tik}</span><span class="tx"><b>Adım hedefi</b></span><span class="v n">6.240</span></div>
 <div class="it"><span class="c"></span><span class="tx"><b>36 g protein daha</b><small>Ne yesem? Tavuk şiş, +38 g</small></span><span class="v n">74 / 110</span></div>
 <div class="it"><span class="c"></span><span class="tx"><b>1 L su</b></span><span class="v n">1,5 / 2,5</span></div></div>` + nav;

/* ---------- 3 · Akış: zümrüt üst, lila halka içinde kilo; altta günün zaman çizgisi ---------- */
const halka = p => { const R = 112, C = 2 * Math.PI * R; return `<svg width="260" height="260" viewBox="0 0 260 260"><circle cx="130" cy="130" r="${R}" fill="none" stroke="rgba(205,185,255,.16)" stroke-width="18"/><circle cx="130" cy="130" r="${R}" fill="none" stroke="${L}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${C * p} ${C}" transform="rotate(-90 130 130)"/><circle cx="${130 + R * Math.sin(2 * Math.PI * p)}" cy="${130 - R * Math.cos(2 * Math.PI * p)}" r="13" fill="${V}" stroke="${Z}" stroke-width="4"/></svg>`; };
const S3 = head(`
.top{position:absolute;inset:0 0 auto 0;height:470px;background:${Z}}
.ring{position:absolute;top:112px;left:65px}
.k{position:absolute;top:168px;left:0;right:0;text-align:center}.k span{font:600 11.5px Figtree;letter-spacing:.12em;text-transform:uppercase;color:${L}}
.k b{display:block;font:700 68px/.95 Outfit;letter-spacing:-.05em;margin-top:6px}.k b small{font:500 22px Outfit;letter-spacing:0;color:rgba(255,255,255,.5);margin-left:2px}
.k em{display:block;margin-top:6px;font-style:normal;font-size:14px;color:rgba(255,255,255,.7)}
.lbs{position:absolute;top:392px;left:26px;right:26px;display:flex;justify-content:space-between;align-items:center;font:600 12.5px Figtree;color:rgba(255,255,255,.6)}
.lbs span.m{background:rgba(205,185,255,.16);color:${L};border-radius:99px;padding:6px 12px}
.bot{position:absolute;top:446px;left:0;right:0;bottom:0;background:${L};border-radius:30px 30px 0 0;color:${Z};padding:20px 22px}
.bot h3{margin:0 0 10px;display:flex;justify-content:space-between;font:700 13px Figtree;letter-spacing:.1em;text-transform:uppercase;opacity:.75}
.tl{position:relative;padding-left:26px}.tl::before{content:"";position:absolute;left:8px;top:8px;bottom:12px;width:2px;background:rgba(6,57,44,.2)}
.ev{position:relative;display:flex;align-items:baseline;gap:12px;padding:7px 0}
.ev::before{content:"";position:absolute;left:-23px;top:13px;width:12px;height:12px;border-radius:50%;background:${L};border:2.5px solid ${Z}}
.ev.ok::before{background:${Z}}.ev.su::before{width:18px;height:18px;left:-26px;top:9px;background:${V};border-color:${Z};box-shadow:0 0 0 5px rgba(6,57,44,.12)}
.ev time{font:600 13px Figtree;opacity:.6;width:44px;flex:none}.ev b{font:600 15px Figtree}.ev.ok b{opacity:.5;text-decoration:line-through}.ev small{display:block;font-size:12.5px;opacity:.65}
.ev.su{background:rgba(255,255,255,.55);border-radius:16px;padding:10px 12px;margin:4px 0 4px -6px}.ev.su time{opacity:1}
.ev .bt{margin-left:auto;align-self:center;background:${Z};color:#fff;border-radius:12px;padding:8px 12px;font:700 13px Figtree}`, Z) + `<div class="top"></div>` + hd() + `
<div class="ring">${halka(.54)}</div>
<div class="k"><span>54 günde</span><b class="n">−7,6<small>kg</small></b><em>Şimdi 88,6 kg</em></div>
<div class="lbs"><span class="n">96,2 kg</span><span class="m">Hedefin %54'ü · Ocak sonu</span><span class="n">82 kg</span></div>
<div class="bot"><h3>Günün akışı<span>3 / 6</span></h3><div class="tl">
 <div class="ev ok"><time>08:30</time><b>Tartı · 88,6 kg</b></div>
 <div class="ev ok"><time>13:00</time><b>Öğle · 31 g protein</b></div>
 <div class="ev su"><time>Şimdi</time><span><b>Akşam: tavuk şiş</b><small>36 g protein kaldı</small></span><span class="bt">Ekle</span></div>
 <div class="ev"><time>21:00</time><b>Takviye · 2 tane</b></div>
 <div class="ev"><time>Pazar</time><b>İğne · karın sağ</b></div></div></div>` + nav;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [ad, h] of [['1-gece', S1], ['2-lila', S2], ['3-akis', S3]]) {
    const f = path.join(OUT, '_' + ad + '.html'); fs.writeFileSync(f, h);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f);
  }
  await b.close(); console.log('tamam');
})();
