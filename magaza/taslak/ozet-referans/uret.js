// Kullanıcının referans Özet tasarımının sadeleştirilmiş hâli (yalnızca görsel taslak; uygulamaya uygulanmadı).
// Tek renk ailesi (zümrüt), az kart, tekrar eden bilgi yok, kaydırmadan sığar.
// Çalıştırma: node magaza/taslak/ozet-referans/uret.js <playwright modül yolu>
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = __dirname;
const ic = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ev: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  gun: ic('<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M8 9c0-2 1.5-3 4-3s4 1 4 3"/>'),
  analiz: ic('<path d="M5 20V11M12 20V5M19 20v-6"/>'),
  igne: ic('<path d="M18 2l4 4M15 5l4 4M17 7l-9 9-4 1 1-4 9-9M7 13l4 4M2 22l3-3"/>'),
  yaprak: ic('<path d="M20 4C11 4 5 9 5 17v3"/><path d="M20 4c0 9-5 14-13 14"/>'),
  ayar: ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  pay: ic('<path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
  tik: ic('<path d="M5 12l5 5 9-10"/>', 2.6),
  sag: ic('<path d="M9 6l6 6-6 6"/>', 2),
  tarti: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 9l1.5-1.5"/>'),
  ogun: ic('<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M8 9c0-2 1.5-3 4-3s4 1 4 3"/>'),
  su: ic('<path d="M7 4h10l-1.5 16h-7z"/><path d="M7.5 9h9"/>'),
  madalya: ic('<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 19l4.5 2L15 13.5"/>'),
};
const W = [95.9, 94.6, 93.4, 92.4, 91.2, 90.6, 89.4, 88.6, 87.5, 86.9, 85.6, 84.8, 84.1, 83.0, 82.2, 81.5, 80.9, 80.1, 79.4, 78.9];
const spark = (w, h) => { const mx = 96.4, mn = 78.4, z = W.map((v, i) => [i / (W.length - 1) * w, 4 + (mx - v) / (mx - mn) * (h - 8)]);
  const d = z.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), e = z.at(-1);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FF0D6" stop-opacity=".22"/><stop offset="1" stop-color="#9FF0D6" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#sg)"/><path d="${d}" fill="none" stroke="#9FF0D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0] - 3}" cy="${e[1]}" r="4" fill="#E3FFF5"/></svg>`; };
const ring = p => { const r = 46, C = 2 * Math.PI * r; return `<svg width="108" height="108" viewBox="0 0 108 108"><circle cx="54" cy="54" r="${r}" fill="none" stroke="#E3ECE8" stroke-width="9"/><circle cx="54" cy="54" r="${r}" fill="none" stroke="#0E7C66" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * p} ${C}" transform="rotate(-90 54 54)"/></svg>`; };
const satir = (ad, v, h, p, ok) => `<div class="sr${ok ? ' ok' : ''}"><div class="s1"><b>${ad}</b><span class="n">${v} <small>/ ${h}</small></span>${ok ? `<i class="ck">${I.tik}</i>` : ''}</div><div class="br"><i style="width:${Math.min(100, p * 100)}%"></i></div></div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:#0B2420;background:radial-gradient(140% 420px at 85% -120px,#DDEFE7 0%,#F1F5F3 70%) #F1F5F3}
.n{font-variant-numeric:tabular-nums}svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font:600 15px Figtree}
.hd{position:absolute;top:52px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:center}
.hd .lg{display:flex;align-items:center;gap:9px}.hd .lg svg{width:24px;height:24px;color:#0E7C66}
.hd b{display:block;font:700 28px/1 Outfit;letter-spacing:-.03em}.hd small{display:block;font:500 13px Figtree;color:#5F726C;margin-top:3px}
.hd .g{width:40px;height:40px;border-radius:14px;background:#fff;display:grid;place-items:center;box-shadow:0 1px 2px rgba(11,36,32,.05),0 8px 18px -12px rgba(11,59,51,.35)}.hd .g svg{width:20px;height:20px}

.hero{position:absolute;top:112px;left:16px;right:16px;height:206px;border-radius:26px;overflow:hidden;color:#fff;
 background:radial-gradient(90% 100% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(165deg,#0B3B33,#062520);box-shadow:0 18px 36px -22px rgba(6,37,32,.85)}
.hero .k{position:absolute;left:20px;top:18px}.hero .k span{font:600 11px Figtree;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.62)}
.hero .k b{display:block;font:700 56px/1 Outfit;letter-spacing:-.05em;margin-top:6px}.hero .k b small{font:500 20px Outfit;color:rgba(255,255,255,.55);letter-spacing:0;margin-left:3px}
.hero .k em{display:block;margin-top:5px;font-style:normal;font-size:13.5px;color:rgba(255,255,255,.7)}.hero .k em b{display:inline;font:600 13.5px Figtree;letter-spacing:0;color:#fff}
.hero .gl{position:absolute;right:20px;top:20px;text-align:right}.hero .gl b{display:block;font:700 30px/1 Outfit;letter-spacing:-.03em}.hero .gl small{display:block;margin-top:4px;font-size:12.5px;color:rgba(255,255,255,.65);line-height:1.35}
.hero .sp{position:absolute;left:0;right:0;bottom:46px}
.hero .ft{position:absolute;left:20px;right:14px;bottom:12px;display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:rgba(255,255,255,.7)}.hero .ft b{color:#fff;font-weight:600}
.hero .ft span.p{width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.1);display:grid;place-items:center;color:#9FF0D6}.hero .ft span.p svg{width:16px;height:16px}

.card{position:absolute;left:16px;right:16px;background:#fff;border-radius:24px;box-shadow:0 1px 2px rgba(11,36,32,.04),0 14px 30px -22px rgba(11,59,51,.4)}
.bugun{top:334px;padding:16px 18px 14px}
.bugun h2{margin:0 0 12px;display:flex;justify-content:space-between;align-items:baseline;font:700 18px Outfit;letter-spacing:-.01em;color:#0B3B33}.bugun h2 small{font:500 12.5px Figtree;color:#8FA39C}
.bgr{display:flex;gap:16px;align-items:center}
.rg{position:relative;flex:none}.rg div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.rg b{font:700 26px Outfit;letter-spacing:-.03em}.rg small{font-size:11px;color:#5F726C}
.rows{flex:1;min-width:0;display:flex;flex-direction:column;gap:11px}
.s1{display:flex;align-items:baseline;gap:6px;font-size:13.5px}.s1 b{font-weight:600;flex:1}.s1 span{font:600 13px Figtree}.s1 span small{font-weight:500;color:#8FA39C}
.ck{width:16px;height:16px;border-radius:50%;background:#0E7C66;color:#fff;display:grid;place-items:center;align-self:center}.ck svg{width:10px;height:10px}
.br{height:5px;border-radius:9px;background:#E7EFEB;margin-top:5px;overflow:hidden}.br i{display:block;height:100%;border-radius:9px;background:#0E7C66}
.sr:not(.ok) .br i{background:#4FA88E}

.hiz{position:absolute;top:556px;left:16px;right:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.hiz div{height:62px;border-radius:18px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:600 12px Figtree;color:#2E4A43;box-shadow:0 1px 2px rgba(11,36,32,.04),0 10px 20px -18px rgba(11,59,51,.5)}
.hiz svg{width:22px;height:22px;color:#0E7C66}

.sira{top:634px;display:grid;grid-template-columns:1fr 1px 1fr;align-items:center;padding:14px 16px}
.sira .bl{display:flex;flex-direction:column;gap:2px;min-width:0}.sira .bl span{font:600 11px Figtree;letter-spacing:.08em;text-transform:uppercase;color:#5F726C}
.sira .bl b{font:700 17px Outfit;letter-spacing:-.01em}.sira .bl small{font-size:12px;color:#5F726C}
.sira .ay{width:1px;height:46px;background:#E7EFEB}.sira .bl:last-child{padding-left:16px}
.sira em{font-style:normal;display:inline-block;margin-left:6px;font:700 11.5px Figtree;color:#0E7C66;background:#E1F3EC;border-radius:99px;padding:2px 8px;vertical-align:2px}

.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:rgba(255,255,255,.95);border-top:1px solid #E0E8E4;display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:#8FA39C}.nav div svg{width:24px;height:24px}.nav .on{color:#0E7C66}
.nav .pl{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:#0B3B33;color:#fff;display:grid;place-items:center;font:300 32px Figtree;box-shadow:0 10px 20px -8px rgba(11,59,51,.6)}
</style></head><body><div class="ph">
<div class="stat"><span>23:28</span><span>●●● ▮</span></div>
<div class="hd"><span class="lg">${I.yaprak}<span><b>Hafif</b><small>28 Kasım Cumartesi</small></span></span><span class="g">${I.ayar}</span></div>

<div class="hero">
 <div class="k"><span>İlk iğneden bu yana · 73 gün</span><b class="n">−17,0<small>kg</small></b><em class="n">95,9 → <b>78,9 kg</b></em></div>
 <div class="gl"><b class="n">%85</b><small>hedef 76,0 kg<br>~16 Aralık</small></div>
 <div class="sp">${spark(358, 40)}</div>
 <div class="ft"><span class="n">Haftada <b>−1,7 kg</b> · hedefe <b>2,9 kg</b></span><span class="p">${I.pay}</span></div>
</div>

<div class="card bugun"><h2>Bugün<small>4 hedefin 1'i tamam</small></h2>
 <div class="bgr"><div class="rg">${ring(.72)}<div><b class="n">%72</b><small>günlük</small></div></div>
  <div class="rows">${satir('Protein', '100', '200 g', .5)}${satir('Su', '1,6', '2,6 L', .62)}${satir('Adım', '13.461', '10.000', 1, 1)}${satir('Takviye', '1', '7', 1 / 7)}</div></div></div>

<div class="hiz"><div>${I.tarti}Kilo</div><div>${I.ogun}Öğün</div><div>${I.su}Su</div><div>${I.igne}İğne</div></div>

<div class="card sira">
 <div class="bl"><span>Sıradaki iğne</span><b>2 Ara, Salı<em>3 gün</em></b><small>son: 25 Kasım</small></div>
 <div class="ay"></div>
 <div class="bl"><span>Sıradaki rozet</span><b>7 gün adım<em>1 gün</em></b><small>son: 21 tartı · 27 Kas</small></div>
</div>

<div class="nav"><div class="on">${I.ev}Özet</div><div>${I.gun}Günlük</div><div><span class="pl">+</span></div><div>${I.analiz}Analiz</div><div>${I.igne}İğneler</div></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const f = path.join(OUT, '_ozet.html'); fs.writeFileSync(f, html);
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, 'ozet-sade.png') }); fs.unlinkSync(f);
  await b.close(); console.log('tamam');
})();
