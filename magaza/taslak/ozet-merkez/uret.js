// Özet "Merkez" taslağı: kaydırmadan tek ekranda her şey. Üstte yolculuk şeridi, ortada "Şimdi" (sıradaki tek iş),
// altta 3×3 canlı kutu: her kutu bir sayfaya gider ve kendi küçük göstergesini taşır.
// Çalıştırma: node magaza/taslak/ozet-merkez/uret.js <playwright modül yolu>
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = __dirname;
const ic = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ev: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  gun: ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>'),
  tarti: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 9l1.5-1.5"/>'),
  igne: ic('<path d="M18 2l4 4M15 5l4 4M17 7l-9 9-4 1 1-4 9-9M7 13l4 4M2 22l3-3"/>'),
  yaprak: ic('<path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/>'),
  ayar: ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  hap: ic('<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="M9.5 8.8l4.6 6.6"/>'),
  ok: ic('<path d="M5 12l5 5 9-10"/>', 2.4),
  belge: ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  sag: ic('<path d="M9 6l6 6-6 6"/>'),
};
const ring = (p, c, bg, r, w) => { const L = 2 * Math.PI * r, s = 2 * r + w; return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${w}"/><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L * p} ${L}" transform="rotate(-90 ${s / 2} ${s / 2})"/></svg>`; };
const KG = [96.2, 95.6, 95.1, 94.8, 94.1, 93.7, 93.2, 92.9, 92.3, 91.9, 91.6, 91.0, 90.7, 90.2, 89.8, 89.5, 89.1, 88.6];
const curve = (w, h) => { const mn = 88.2, mx = 96.4, xy = KG.map((v, i) => [i / (KG.length - 1) * w, h - 4 - (mx - v) / (mx - mn) * (h - 10)]);
  const z = KG.map((v, i) => [xy[i][0], 4 + (mx - v) / (mx - mn) * (h - 12)]);
  const d = z.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), e = z.at(-1);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FF0D6" stop-opacity=".28"/><stop offset="1" stop-color="#9FF0D6" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#cg)"/><path d="${d}" fill="none" stroke="#9FF0D6" stroke-width="2.2" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="7" fill="#9FF0D6" opacity=".25"/><circle cx="${e[0]}" cy="${e[1]}" r="3.6" fill="#E3FFF5"/></svg>`; };

const sayfa = koyu => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
:root{--bg:#EEF3F0;--yuz:#FFFFFF;--fg:#0B2420;--soluk:#62756F;--cizgi:#E2EAE6;--zm:#0E7C66;--sh:0 1px 2px rgba(11,36,32,.05),0 16px 30px -22px rgba(11,59,51,.45);
 --pr:#C27A12;--prs:#FBF0DC;--su:#2E8BC0;--sus:#E2F0F9;--ad:#1C8EA6;--ads:#DDF1F4;--ig:#3651A0;--igs:#E8EDF9;--tk:#B8577A;--tks:#F8E7EE;--ny:#B06D10;--nys:#FCEFD9;--ol:#0E7C66;--ols:#E1F3EC;--rz:#A07A1C;--rzs:#F7EED6;--rp:#5B6B78;--rps:#ECF0F3}
${koyu ? `:root{--bg:#07161A;--yuz:#10221F;--fg:#E4F1EC;--soluk:#8FA8A1;--cizgi:#1D3631;--zm:#43C9A0;--sh:0 1px 2px rgba(0,0,0,.3),0 16px 30px -22px rgba(0,0,0,.7);
 --pr:#E0A040;--prs:#2E2412;--su:#5DB0E0;--sus:#112A38;--ad:#4FC2D2;--ads:#0F2E33;--ig:#8EA4EC;--igs:#18203A;--tk:#E890B2;--tks:#331A25;--ny:#E8A848;--nys:#30230F;--ol:#5AD6AE;--ols:#103A30;--rz:#E2C068;--rzs:#2D2611;--rp:#AAB7C2;--rps:#1A2228}` : ''}
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:var(--fg);background:radial-gradient(130% 380px at 90% -80px,${koyu ? '#0E2D27' : '#DDEFE7'} 0%,var(--bg) 70%) var(--bg)}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}.n{font-variant-numeric:tabular-nums}svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font:600 15px Figtree}
.hd{position:absolute;top:50px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:center}
.hd .lg{display:flex;align-items:center;gap:9px}.hd .lg svg{width:22px;height:22px;color:var(--zm)}
.hd b{font:700 24px/1 Outfit;letter-spacing:-.03em}.hd small{display:block;font:500 12.5px Figtree;color:var(--soluk);margin-top:2px}
.hd .g{width:38px;height:38px;border-radius:13px;background:var(--yuz);display:grid;place-items:center;box-shadow:var(--sh)}.hd .g svg{width:19px;height:19px}

/* yolculuk şeridi */
.yol{position:absolute;top:100px;left:16px;right:16px;height:150px;border-radius:26px;overflow:hidden;color:#fff;
 background:radial-gradient(90% 120% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(165deg,#0B3B33,#062520);box-shadow:0 20px 36px -22px rgba(6,37,32,.9)}
.yol .c{position:absolute;right:0;top:12px}
.yol .k{position:absolute;left:18px;top:16px}.yol .k span{font:600 11px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#9FF0D6}
.yol .k b{display:block;font:700 46px/1 Outfit;letter-spacing:-.045em;margin-top:6px}.yol .k b small{font:500 18px Outfit;letter-spacing:0;color:rgba(255,255,255,.6);margin-left:3px}
.yol .k em{font-style:normal;font-size:12.5px;color:rgba(255,255,255,.72)}
.tr{position:absolute;left:18px;right:18px;bottom:16px}
.tr .ra{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.14)}
.tr .ra i{position:absolute;left:0;top:0;bottom:0;width:54%;border-radius:9px;background:linear-gradient(90deg,#5EE0B5,#9FF0D6)}
.tr .ra u{position:absolute;left:54%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(159,240,214,.35)}
.tr .lb{display:flex;justify-content:space-between;margin-top:7px;font:600 11.5px Figtree;color:rgba(255,255,255,.62)}.tr .lb b{color:#fff}

/* şimdi */
.simdi{position:absolute;top:262px;left:16px;right:16px;background:var(--yuz);border-radius:22px;box-shadow:var(--sh);padding:12px 12px 10px 12px}
.simdi .ust{display:flex;align-items:center;gap:12px}
.simdi .ik{width:44px;height:44px;border-radius:15px;background:var(--tks);color:var(--tk);display:grid;place-items:center;flex:none}.simdi .ik svg{width:22px;height:22px}
.simdi .tx{flex:1;min-width:0}.simdi .tx span{font:700 10.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:var(--tk)}
.simdi .tx b{display:block;font:700 16.5px/1.2 Outfit;letter-spacing:-.01em}.simdi .tx small{font-size:12.5px;color:var(--soluk)}
.simdi .bt{flex:none;display:flex;align-items:center;gap:6px;border-radius:14px;padding:10px 14px;background:var(--tk);color:${koyu ? '#1A0D13' : '#fff'};font:700 14px Figtree}.simdi .bt svg{width:16px;height:16px}
.simdi .alt{display:flex;gap:6px;margin-top:10px;padding-top:9px;border-top:1px solid var(--cizgi);font:500 12px Figtree;color:var(--soluk);white-space:nowrap}
.simdi .alt span{display:flex;align-items:center;gap:5px;background:var(--bg);border-radius:99px;padding:4px 9px}.simdi .alt i{width:7px;height:7px;border-radius:50%}
.simdi .alt span:first-child{color:var(--soluk);background:none;padding-left:2px}

/* 3×3 */
.gr{position:absolute;top:400px;left:16px;right:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.t{height:106px;border-radius:20px;background:var(--yuz);box-shadow:var(--sh);padding:11px 11px 10px;position:relative;overflow:hidden;display:flex;flex-direction:column}
.t::before{content:"";position:absolute;inset:0;background:linear-gradient(160deg,var(--s) 0%,transparent 70%);opacity:${koyu ? .9 : 1}}
.t>*{position:relative}
.t h5{margin:0;font:700 10.5px Figtree;letter-spacing:.09em;text-transform:uppercase;color:var(--c)}
.t b{font:700 21px/1.05 Outfit;letter-spacing:-.03em;margin-top:5px}.t b small{font:500 11.5px Figtree;color:var(--soluk);letter-spacing:0;margin-left:1px}
.t p{margin:auto 0 0;font-size:11.5px;color:var(--soluk);line-height:1.25}
.blk{display:grid;grid-template-columns:repeat(11,1fr);gap:2.5px;margin-top:auto}.blk i{aspect-ratio:1;border-radius:3px;background:var(--cizgi)}.blk i.on{background:var(--c)}
.cam{position:absolute;right:11px;bottom:10px;width:26px;height:44px;border:2px solid var(--c);border-top:0;border-radius:3px 3px 9px 9px;overflow:hidden;opacity:.95}
.cam i{position:absolute;left:0;right:0;bottom:0;height:60%;background:var(--c);opacity:.55}
.rg{position:absolute;right:9px;bottom:9px}
.dt{display:flex;gap:4px;margin-top:auto}.dt i{flex:1;height:7px;border-radius:9px;background:var(--cizgi)}.dt i.on{background:var(--c)}.dt i.bu{background:var(--c);opacity:.35}
.pl{display:flex;gap:5px;margin-top:auto}.pl i{width:22px;height:11px;border-radius:9px;border:1.8px solid var(--c)}.pl i.on{background:var(--c)}
.ny .e{position:absolute;right:8px;top:30px;font-size:30px}.ny b{font-size:15px;line-height:1.15;max-width:72px}
.mini{position:absolute;right:10px;bottom:30px}
.md{position:absolute;right:9px;bottom:9px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#FFE9A8,#D9A93E);box-shadow:0 4px 8px -3px rgba(0,0,0,.3);font:700 13px Outfit;color:#5A410A}
.rp svg.d{position:absolute;right:10px;bottom:10px;width:28px;height:28px;color:var(--c);opacity:.9}

.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:${koyu ? 'rgba(10,24,22,.92)' : 'rgba(255,255,255,.94)'};border-top:1px solid var(--cizgi);display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:var(--soluk)}.nav div svg{width:24px;height:24px}.nav .on{color:var(--zm)}
.nav .pls{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:${koyu ? '#9FF0D6' : '#0B3B33'};color:${koyu ? '#04201A' : '#fff'};display:grid;place-items:center;font:300 32px Figtree;box-shadow:0 10px 20px -8px rgba(11,59,51,.6)}
</style></head><body><div class="ph">
<div class="stat"><span>20:41</span><span>●●● ▮</span></div>
<div class="hd"><span class="lg">${I.yaprak}<span><b>Hafif</b><small>Cumartesi akşamı · 28 Kasım</small></span></span><span class="g">${I.ayar}</span></div>

<div class="yol"><div class="c">${curve(200, 72)}</div>
  <div class="k"><span>54 günde</span><b class="n">−7,6<small>kg</small></b><em>Şimdi 88,6 kg</em></div>
  <div class="tr"><div class="ra"><i></i><u></u></div><div class="lb"><span class="n">96,2</span><span>hedefe <b class="n">6,6 kg</b> · bu hızla <b>Ocak sonu</b></span><span class="n">82</span></div></div></div>

<div class="simdi"><div class="ust"><span class="ik">${I.hap}</span><span class="tx"><span>Şimdi · 21:00</span><b>Akşam takviyesi</b><small>Magnezyum ve Omega-3</small></span><span class="bt">${I.ok}Aldım</span></div>
  <div class="alt"><span>Sonra</span><span><i style="background:var(--su)"></i>1 L su</span><span><i style="background:var(--ol)"></i>Yarın 08:30 tartı</span><span><i style="background:var(--ig)"></i>Pazar iğne</span></div></div>

<div class="gr">
  <div class="t" style="--c:var(--pr);--s:var(--prs)"><h5>Protein</h5><b class="n">74<small>/110 g</small></b><div class="blk">${Array.from({ length: 22 }, (_, i) => `<i class="${i < 15 ? 'on' : ''}"></i>`).join('')}</div></div>
  <div class="t" style="--c:var(--su);--s:var(--sus)"><h5>Su</h5><b class="n">1,5<small>/2,5 L</small></b><p>+ bardak</p><span class="cam"><i></i></span></div>
  <div class="t" style="--c:var(--ad);--s:var(--ads)"><h5>Adım</h5><b class="n">6.240</b><p>%83</p><span class="rg">${ring(.83, 'var(--ad)', 'var(--cizgi)', 15, 5)}</span></div>
  <div class="t" style="--c:var(--ig);--s:var(--igs)"><h5>İğne</h5><b class="n">3 gün</b><p>Pazar · karın sağ</p><div class="dt" style="margin-top:6px">${[1, 1, 1, 1, 2, 0, 0].map(x => `<i class="${x === 1 ? 'on' : x === 2 ? 'bu' : ''}"></i>`).join('')}</div></div>
  <div class="t" style="--c:var(--tk);--s:var(--tks)"><h5>Takviye</h5><b class="n">1<small>/3</small></b><p>akşam 2 tane</p><div class="pl" style="margin-top:6px"><i class="on"></i><i></i><i></i></div></div>
  <div class="t ny" style="--c:var(--ny);--s:var(--nys)"><h5>Ne yesem?</h5><b>Tavuk şiş</b><p class="n">+38 g protein</p><i class="e">🍗</i></div>
  <div class="t" style="--c:var(--ol);--s:var(--ols)"><h5>Ölçüler</h5><b class="n">−7<small>cm bel</small></b><p>bel/boy 0,52</p><span class="mini"><svg width="40" height="22" viewBox="0 0 40 22"><path d="M2 4L12 8L20 9L28 14L38 18" fill="none" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/></svg></span></div>
  <div class="t" style="--c:var(--rz);--s:var(--rzs)"><h5>Başarılar</h5><b class="n">12</b><p>sıradaki:<br>30 gün su</p><span class="md">30</span></div>
  <div class="t rp" style="--c:var(--rp);--s:var(--rps)"><h5>Doktor</h5><b style="font-size:16px">Rapor</b><p>PDF hazırla</p>${I.belge.replace('<svg', '<svg class="d"')}</div>
</div>
<div class="nav"><div class="on">${I.ev}Özet</div><div>${I.gun}Günlük</div><div><span class="pls">+</span></div><div>${I.tarti}Kilo</div><div>${I.igne}İğneler</div></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [ad, k] of [['merkez-acik', 0], ['merkez-koyu', 1]]) {
    const f = path.join(OUT, '_' + ad + '.html'); fs.writeFileSync(f, sayfa(k));
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f);
  }
  await b.close(); console.log('tamam');
})();
