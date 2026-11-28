// Hafif süper uygulama ana ekranı + renk paleti.
// Palet: açık zemin, canlı zümrüt ana renk, mercan vurgu, her hizmete kendi pastel tonu.
// Çalıştırma: node magaza/taslak/superapp/uret.js <playwright modül yolu>
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = __dirname;
const P = {
  ana: ['Zümrüt', '#0E9F7E', 'Ana renk · başlık alanı, düğmeler'],
  derin: ['Derin zümrüt', '#08584A', 'Gölgeler, koyu yazılar'],
  murekkep: ['Mürekkep', '#13201D', 'Metin'],
  zemin: ['Sis', '#F4F7F6', 'Sayfa zemini'],
  mercan: ['Mercan', '#FF6F4E', 'Vurgu · tek dikkat noktası'],
  limon: ['Limon', '#FFD84D', 'Rozet, kutlama'],
};
const PAS = { nane: '#DDF5EC', gok: '#E2EEFF', seftali: '#FFE8DE', lila: '#ECE6FF', krem: '#FFF4D2', pembe: '#FFE4EC', su: '#DDF3F7', gri: '#EDF0EF' };
const ic = (d, w = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ev: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  gun: ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>'),
  tarti: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 9l1.5-1.5"/>'),
  igne: ic('<path d="M18 2l4 4M15 5l4 4M17 7l-9 9-4 1 1-4 9-9M7 13l4 4M2 22l3-3"/>'),
  yaprak: ic('<path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/>'),
  zil: ic('<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  sag: ic('<path d="M9 6l6 6-6 6"/>', 2.2),
};
const sayfa = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:${P.murekkep[1]};background:${P.zemin[1]}}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}.n{font-variant-numeric:tabular-nums}svg{display:block}
.ust{position:absolute;inset:0 0 auto 0;height:252px;background:radial-gradient(120% 120% at 100% 0%,#2FC79E 0%,transparent 55%),linear-gradient(160deg,${P.ana[1]},${P.derin[1]});border-radius:0 0 30px 30px}
.ust::after{content:"";position:absolute;right:-40px;top:40px;width:200px;height:200px;border-radius:50%;border:28px solid rgba(255,255,255,.06)}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font:600 15px Figtree;color:#fff;z-index:2}
.hd{position:absolute;top:54px;left:20px;right:20px;display:flex;align-items:center;gap:12px;color:#fff;z-index:2}
.av{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center}.av svg{width:22px;height:22px}
.hd .tx{flex:1}.hd small{display:block;font:500 13px Figtree;opacity:.8}.hd b{font:700 20px Outfit;letter-spacing:-.01em}
.zil{position:relative;width:42px;height:42px;border-radius:14px;background:rgba(255,255,255,.16);display:grid;place-items:center}.zil svg{width:21px;height:21px}
.zil i{position:absolute;top:9px;right:10px;width:9px;height:9px;border-radius:50%;background:${P.mercan[1]};border:2px solid ${P.ana[1]}}

/* kilo "cüzdan" kartı */
.kart{position:absolute;top:116px;left:16px;right:16px;height:176px;border-radius:26px;background:#fff;box-shadow:0 20px 40px -24px rgba(8,88,74,.55);padding:18px 20px;z-index:2}
.kart .r1{display:flex;justify-content:space-between;align-items:flex-start}
.kart span.l{font:700 11.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:${P.ana[1]}}
.kart b.k{display:block;font:700 54px/1 Outfit;letter-spacing:-.05em;margin-top:6px}.kart b.k small{font:500 20px Outfit;letter-spacing:0;color:#7D8B87;margin-left:3px}
.kart .sm{font-size:13.5px;color:#5E6E69;margin-top:4px}.kart .sm b{color:${P.murekkep[1]}}
.eta{background:${PAS.seftali};color:#C24A2C;border-radius:14px;padding:8px 12px;text-align:center;font:700 14px Outfit}.eta small{display:block;font:600 11px Figtree;color:#A0583F}
.yol{margin-top:16px}.yol .ra{position:relative;height:10px;border-radius:9px;background:${PAS.gri}}
.yol .ra i{position:absolute;inset:0 46% 0 0;border-radius:9px;background:linear-gradient(90deg,#5FD9B6,${P.ana[1]})}
.yol .ra u{position:absolute;left:54%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:#fff;border:4px solid ${P.ana[1]};box-shadow:0 3px 8px rgba(8,88,74,.3)}
.yol .lb{display:flex;justify-content:space-between;margin-top:7px;font:600 12px Figtree;color:#7D8B87}.yol .lb b{color:${P.ana[1]}}

/* hızlı işlemler */
.hiz{position:absolute;top:308px;left:16px;right:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.hiz div{display:flex;flex-direction:column;align-items:center;gap:7px;font:600 12px Figtree;color:#3E4C48;text-align:center;line-height:1.15}
.hiz span{width:58px;height:58px;border-radius:20px;background:#fff;display:grid;place-items:center;font-size:26px;box-shadow:0 10px 20px -16px rgba(8,88,74,.6);position:relative}
.hiz span::after{content:"+";position:absolute;right:-3px;bottom:-3px;width:20px;height:20px;border-radius:50%;background:${P.ana[1]};color:#fff;font:700 15px/20px Figtree;text-align:center;border:2px solid ${P.zemin[1]}}

/* hizmetler */
.bas{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;align-items:baseline}.bas b{font:700 18px Outfit;letter-spacing:-.01em}.bas small{font:600 13px Figtree;color:${P.ana[1]}}
.hz{position:absolute;top:438px;left:12px;right:12px;display:grid;grid-template-columns:repeat(4,1fr);row-gap:14px}
.hz div{display:flex;flex-direction:column;align-items:center;gap:6px;font:600 12.5px Figtree;color:#2E3B37;position:relative}
.hz span{width:62px;height:62px;border-radius:21px;display:grid;place-items:center;font-size:31px;background:var(--b)}
.hz em{position:absolute;top:-6px;right:6px;font:700 10.5px Figtree;font-style:normal;color:#fff;background:var(--r,${P.mercan[1]});border-radius:99px;padding:2px 7px;border:2px solid ${P.zemin[1]}}

/* öneri bandı */
.band{position:absolute;top:640px;left:16px;right:16px;height:96px;border-radius:24px;overflow:hidden;background:linear-gradient(120deg,${P.mercan[1]},#FF9A62);color:#fff;padding:16px 18px;display:flex;align-items:center}
.band .tx{flex:1;z-index:1}.band small{font:700 11px Figtree;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.band b{display:block;font:700 18px/1.2 Outfit;margin-top:3px}
.band .bt{display:inline-block;margin-top:8px;background:#fff;color:#C24A2C;border-radius:99px;padding:5px 12px;font:700 12.5px Figtree}
.band .e{font-size:66px;margin-right:-6px;transform:rotate(-10deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.18))}
.band::before{content:"";position:absolute;right:-30px;bottom:-60px;width:170px;height:170px;border-radius:50%;background:rgba(255,255,255,.14)}
.nok{position:absolute;top:744px;left:0;right:0;display:flex;justify-content:center;gap:5px}.nok i{width:6px;height:6px;border-radius:9px;background:#CBD5D1}.nok i.on{width:16px;background:${P.mercan[1]}}

.nav{position:absolute;left:0;right:0;bottom:0;height:80px;background:#fff;box-shadow:0 -10px 30px -20px rgba(8,88,74,.4);display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px;border-radius:24px 24px 0 0}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:#93A19D}.nav div svg{width:24px;height:24px}.nav .on{color:${P.ana[1]}}
.nav .pl{width:54px;height:54px;margin:-20px auto 0;border-radius:50%;background:${P.ana[1]};color:#fff;display:grid;place-items:center;font:300 34px Figtree;box-shadow:0 10px 22px -8px rgba(14,159,126,.7);border:4px solid #fff}
</style></head><body><div class="ph">
<div class="ust"></div><div class="stat"><span>20:41</span><span>●●● ▮</span></div>
<div class="hd"><span class="av">${I.yaprak}</span><span class="tx"><small>İyi akşamlar</small><b>Hafif</b></span><span class="zil">${I.zil}<i></i></span></div>
<div class="kart"><div class="r1"><div><span class="l">54 günde verdiğin</span><b class="k n">−7,6<small>kg</small></b><div class="sm">Şimdi <b class="n">88,6 kg</b> · hedefe 6,6 kg</div></div><div class="eta">Ocak sonu<small>bu hızla hedef</small></div></div>
 <div class="yol"><div class="ra"><i></i><u></u></div><div class="lb"><span class="n">96,2</span><b>%54 yol alındı</b><span class="n">82</span></div></div></div>
<div class="hiz"><div><span class="e">⚖️</span>Kilo gir</div><div><span class="e">💧</span>Su</div><div><span class="e">🥚</span>Protein</div><div><span class="e">💉</span>İğne</div></div>
<div class="bas" style="top:408px"><b>Hafif'te neler var</b><small>Tümü</small></div>
<div class="hz">
 <div style="--b:${PAS.seftali}"><span class="e">🍽️</span>Günlük</div>
 <div style="--b:${PAS.krem}"><span class="e">🥗</span>Ne yesem?<em style="--r:${P.ana[1]}">öneri</em></div>
 <div style="--b:${PAS.gok}"><span class="e">💉</span>İğneler<em>3 gün</em></div>
 <div style="--b:${PAS.su}"><span class="e">👟</span>Adımlar</div>
 <div style="--b:${PAS.pembe}"><span class="e">💊</span>Takviye<em>2</em></div>
 <div style="--b:${PAS.nane}"><span class="e">📏</span>Ölçüler</div>
 <div style="--b:${PAS.lila}"><span class="e">📸</span>Fotoğraf</div>
 <div style="--b:${PAS.krem}"><span class="e">🏅</span>Rozetler</div>
</div>
<div class="band"><div class="tx"><small>Koçun diyor ki</small><b>Akşam 36 g protein<br>daha, hedef tamam</b><span class="bt">Tavuk şiş ekle</span></div><i class="e">🍗</i></div>
<div class="nok"><i class="on"></i><i></i><i></i></div>
<div class="nav"><div class="on">${I.ev}Ana sayfa</div><div>${I.gun}Günlük</div><div><span class="pl">+</span></div><div>${I.tarti}Kilo</div><div>${I.igne}İğneler</div></div>
</div></body></html>`;

const palet = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.pp{width:390px;height:844px;background:#fff;font:15px Figtree;color:#13201D;padding:34px 24px}
h1{margin:0;font:700 30px Outfit;letter-spacing:-.03em}h1+p{margin:4px 0 20px;color:#5E6E69;font-size:14px}
.sw{display:flex;align-items:center;gap:14px;margin-bottom:10px}.sw i{width:64px;height:64px;border-radius:18px;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.sw b{display:block;font:700 16px Outfit}.sw small{display:block;color:#5E6E69;font-size:12.5px}.sw code{font:500 12.5px 'DM Mono';color:#13201D}
.pas{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px}.pas div{height:54px;border-radius:14px;display:flex;align-items:flex-end;padding:6px 8px;font:600 11px Figtree;color:#3E4C48}
h3{margin:20px 0 6px;font:700 13px Figtree;letter-spacing:.08em;text-transform:uppercase;color:#7D8B87}
.oran{display:flex;height:16px;border-radius:9px;overflow:hidden;margin-top:8px}.oran i{display:block}
.ol{display:flex;justify-content:space-between;font-size:12px;color:#5E6E69;margin-top:6px}
</style></head><body><div class="pp"><h1>Hafif paleti</h1><p>Açık, ferah, canlı: süper uygulama hissi</p>
${Object.values(P).map(([a, h, t]) => `<div class="sw"><i style="background:${h}"></i><span><b>${a}</b><code>${h}</code><small>${t}</small></span></div>`).join('')}
<h3>Hizmet pastelleri</h3><div class="pas">${Object.entries(PAS).map(([k, h]) => `<div style="background:${h}">${({nane:'Nane',gok:'Gök',seftali:'Şeftali',lila:'Lila',krem:'Krem',pembe:'Pembe',su:'Su',gri:'Gri'})[k]}</div>`).join('')}</div>
<h3>Kullanım oranı</h3><div class="oran"><i style="width:60%;background:${P.zemin[1]};box-shadow:inset 0 0 0 1px #E2E8E6"></i><i style="width:30%;background:${P.ana[1]}"></i><i style="width:10%;background:${P.mercan[1]}"></i></div>
<div class="ol"><span>%60 Sis + beyaz</span><span>%30 Zümrüt</span><span>%10 Mercan</span></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [ad, h] of [['ana-ekran', sayfa], ['palet', palet]]) {
    const f = path.join(OUT, '_' + ad + '.html'); fs.writeFileSync(f, h);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f);
  }
  await b.close(); console.log('tamam');
})();
