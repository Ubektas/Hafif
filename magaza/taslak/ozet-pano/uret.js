// Özet ekranı yeniden tasarım taslakları (3 seçenek): üstte özet, altta sayfalara giden bölümler.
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
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:#0B2420;background:#F1F5F3}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}
.num{font-variant-numeric:tabular-nums}
svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 26px;font:600 15px Figtree;z-index:5}
.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:rgba(255,255,255,.94);border-top:1px solid #E0E8E4;display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px;z-index:5}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:#8FA39C}.nav div svg{width:24px;height:24px}.nav .on{color:#0E7C66}
.nav .pl{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:#0B3B33;color:#fff;display:grid;place-items:center;font:300 32px Figtree;box-shadow:0 10px 20px -8px rgba(11,59,51,.6)}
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
.top{position:absolute;inset:0 0 auto 0;height:330px;background:radial-gradient(90% 70% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(170deg,#0B3B33,#062520);border-radius:0 0 34px 34px}
.hd{position:absolute;top:54px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;color:#fff}
.hd .lg{display:flex;gap:8px;align-items:center;font:700 26px Outfit;letter-spacing:-.03em}.hd .lg svg{width:22px;height:22px;color:#9FF0D6}
.hd small{display:block;font:500 12.5px Figtree;color:rgba(255,255,255,.6);letter-spacing:0}
.hd .g{width:38px;height:38px;border-radius:13px;background:rgba(255,255,255,.1);color:#fff;display:grid;place-items:center}.hd .g svg{width:20px;height:20px}
.big{position:absolute;top:112px;left:22px;color:#fff}.big span{font:600 11.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#9FF0D6}
.big b{display:block;font:700 64px/1 Outfit;letter-spacing:-.05em;margin-top:6px}.big b small{font:500 22px Outfit;color:rgba(255,255,255,.6);letter-spacing:0;margin-left:4px}
.big em{font-style:normal;font-size:13.5px;color:rgba(255,255,255,.7)}
.goal{position:absolute;top:118px;right:22px;width:104px;text-align:center;color:#fff}
.goal .r{position:relative;width:96px;height:96px;margin:0 auto}.goal .r svg{position:absolute;inset:0}.goal .r div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Outfit}.goal .r div small{font:500 10.5px Figtree;color:rgba(255,255,255,.6)}
.sp{position:absolute;top:232px;left:0;right:0}
.chips{position:absolute;top:280px;left:22px;right:22px;display:flex;gap:6px}.chips span{font:600 12px Figtree;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:5px 10px}
.bento{position:absolute;top:350px;left:16px;right:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.t{background:#fff;border-radius:22px;padding:14px;box-shadow:0 1px 2px rgba(11,36,32,.04),0 14px 30px -20px rgba(11,59,51,.35);position:relative;overflow:hidden}
.t h4{margin:0;font:700 12px Figtree;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}
.t .go{position:absolute;top:12px;right:12px;width:18px;height:18px;color:#9AAAA4}
.t b{font:700 24px Outfit;letter-spacing:-.03em}.t b small{font:500 12.5px Figtree;color:#5F726C;letter-spacing:0}
.t p{margin:2px 0 0;font-size:12.5px;color:#5F726C}
.gun{grid-column:span 2;display:flex;align-items:center;gap:12px;--c:#0E7C66}
.gun .rs{display:flex;gap:12px;margin-left:auto}.gun .rs div{position:relative;width:58px;text-align:center;font:600 11px Figtree;color:#5F726C}.gun .rs i{position:absolute;top:15px;left:0;right:0;font-size:20px}
.ig{--c:#27407A;background:linear-gradient(160deg,#EDF1FA,#fff)}
.ne{--c:#B06D10;background:linear-gradient(160deg,#FBF0DC,#fff)}.ne .e{position:absolute;right:10px;bottom:8px;font-size:40px}
.ad{--c:#1C8EA6}.bs{--c:#9A7A22;background:linear-gradient(160deg,#F8F0DA,#fff)}
.bar{height:6px;border-radius:9px;background:#E7EEEA;margin-top:8px;overflow:hidden}.bar i{display:block;height:100%;border-radius:9px;background:var(--c)}`) + `
<div class="top"></div>
<div class="hd"><span class="lg">${I.yaprak}<span>Hafif<small>28 Kasım Cumartesi</small></span></span><span class="g">${I.ayar}</span></div>
<div class="big"><span>Başlangıçtan bu yana</span><b class="num">−7,6<small>kg</small></b><em>96,2 → <b style="display:inline;font:600 13.5px Figtree">88,6 kg</b> · 54 gün</em></div>
<div class="goal"><div class="r">${ring(.54, '#9FF0D6', 'rgba(255,255,255,.14)', 42, 7)}<div class="num">%54<small>hedefe</small></div></div></div>
<div class="sp">${spark(390, 46, '#9FF0D6', 'rgba(159,240,214,.10)')}</div>
<div class="chips"><span>haftada −0,9 kg</span><span>hedef 82 kg</span><span>~ Ocak sonu</span></div>
<div class="bento">
  <div class="t gun"><div><h4>Bugün</h4><b class="num">3 / 4</b><p>hedefin tamam</p></div>
    <div class="rs"><div>${ring(.67, '#C27A12', '#F4E6CC')}<i class="e">🥚</i>Protein</div><div>${ring(.6, '#2E8BC0', '#DCEBF5')}<i class="e">💧</i>Su</div><div>${ring(.83, '#1C8EA6', '#D6ECF0')}<i class="e">👟</i>Adım</div></div></div>
  <div class="t ig"><h4>İğne</h4><span class="go">${I.ok}</span><b class="num">3 gün</b><p>Pazar 09:00 · karın sağ</p><div class="bar"><i style="width:57%"></i></div></div>
  <div class="t ne"><h4>Ne yesem?</h4><span class="go">${I.ok}</span><b style="font-size:17px;display:block;margin-top:4px;line-height:1.2">Tavuk şiş<br>ve bulgur</b><p>+38 g protein</p><i class="e">🍗</i></div>
  <div class="t ad"><h4>Adımlar</h4><span class="go">${I.ok}</span><b class="num">6.240</b><p>7.500 hedefin</p><div class="bar"><i style="width:83%"></i></div></div>
  <div class="t bs"><h4>Başarılar</h4><span class="go">${I.ok}</span><b class="num">12 <small>rozet</small></b><p>sıradaki: su 30 gün</p></div>
</div>` + nav;

/* ---------- B · Kartpostal: açık zemin, üç halka özeti; altta resimli renkli kutular ---------- */
const B = head(`
.ph{background:#F6F3EC}
.hd{position:absolute;top:52px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:flex-end}
.hd h1{margin:0;font:700 30px/1 Outfit;letter-spacing:-.03em;color:#0B3B33}.hd small{display:block;font:500 13px Figtree;color:#7A8A84;margin-bottom:4px}
.hd .g{width:38px;height:38px;border-radius:13px;background:#fff;color:#0B3B33;display:grid;place-items:center;box-shadow:0 4px 12px -6px rgba(0,0,0,.2)}.hd .g svg{width:20px;height:20px}
.sum{position:absolute;top:116px;left:16px;right:16px;border-radius:28px;padding:18px;background:#fff;box-shadow:0 18px 40px -26px rgba(11,59,51,.5)}
.sum .row{display:flex;align-items:center;justify-content:space-between}
.sum .kg span{font:600 11.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#0E7C66}.sum .kg b{display:block;font:700 46px/1 Outfit;letter-spacing:-.04em;color:#0B3B33;margin-top:4px}.sum .kg b small{font:500 18px Outfit;color:#7A8A84}
.sum .kg em{font-style:normal;font-size:13px;color:#5F726C}
.sum .pill{background:#E1F3EC;color:#0E7C66;border-radius:14px;padding:8px 12px;font:700 13px Figtree;text-align:center}.sum .pill small{display:block;font:500 11px Figtree;color:#5F726C}
.rings{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px;padding-top:14px;border-top:1px dashed #E3E8E5}
.rings div{display:flex;align-items:center;gap:8px}.rings div span{font:600 11px Figtree;color:#7A8A84;line-height:1.25}.rings div b{display:block;font:700 15px Outfit;color:#0B2420}
.sec{position:absolute;top:380px;left:20px;font:700 13px Figtree;letter-spacing:.08em;text-transform:uppercase;color:#7A8A84}
.grid{position:absolute;top:408px;left:16px;right:16px;display:grid;grid-template-columns:1.15fr 1fr;grid-auto-rows:94px;gap:10px}
.k{border-radius:24px;padding:14px;position:relative;overflow:hidden;background:var(--bg)}
.k b{display:block;font:700 18px/1.1 Outfit;letter-spacing:-.02em;color:var(--c)}.k span{display:block;margin-top:3px;font-size:12.5px;color:#4E5F59;max-width:120px}
.k .e{position:absolute;right:-6px;bottom:-8px;font-size:58px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.12))}
.k.t2{grid-row:span 2}.k.t2 .e{font-size:84px;right:-4px;bottom:-6px}
.k.w{grid-column:span 2}`) + `
<div class="hd"><div><small>28 Kasım Cumartesi</small><h1>İyi akşamlar</h1></div><span class="g">${I.ayar}</span></div>
<div class="sum"><div class="row"><div class="kg"><span>Verdiğin kilo</span><b class="num">−7,6 <small>kg</small></b><em>Şimdi 88,6 kg · hedefe 6,6 kg</em></div><div class="pill num">Ocak sonu<small>bu hızla hedef</small></div></div>
  <div class="rings"><div>${ring(.67, '#C27A12', '#F4E6CC', 15, 5)}<span><b class="num">74 g</b>protein</span></div><div>${ring(.6, '#2E8BC0', '#DCEBF5', 15, 5)}<span><b class="num">1,5 L</b>su</span></div><div>${ring(.83, '#1C8EA6', '#D6ECF0', 15, 5)}<span><b class="num">6.240</b>adım</span></div></div></div>
<div class="sec">Bugün için</div>
<div class="grid">
  <div class="k t2" style="--bg:linear-gradient(165deg,#0B3B33,#145A4C);--c:#fff"><b>Kilo yolun</b><span style="color:rgba(255,255,255,.7)">Grafik, ölçüler ve fotoğraflar</span><div style="position:absolute;left:0;right:0;top:86px">${spark(206, 56, '#9FF0D6', 'rgba(159,240,214,.12)')}</div><i class="e">⚖️</i></div>
  <div class="k" style="--bg:#E9EEF9;--c:#27407A"><b>İğne</b><span>3 gün sonra, Pazar</span><i class="e">💉</i></div>
  <div class="k" style="--bg:#FBEFD8;--c:#9A5D0B"><b>Ne yesem?</b><span>Tavuk şiş, +38 g</span><i class="e">🍲</i></div>
  <div class="k" style="--bg:#E2F1F8;--c:#1F6F9C"><b>Su</b><span>1 L kaldı</span><i class="e">💧</i></div>
  <div class="k" style="--bg:#F7E6EE;--c:#9A3D62"><b>Takviye</b><span>Akşam 2 tane</span><i class="e">💊</i></div>
  <div class="k w" style="--bg:#F3EAD2;--c:#7A5A12"><b>Başarıların</b><span style="max-width:220px">12 rozet · sıradaki: 30 gün su</span><i class="e">🏅</i></div>
</div>` + nav;

/* ---------- C · Şerit: kaydırılan kahraman kartları; altta tam genişlik bölüm satırları ---------- */
const C = head(`
.hd{position:absolute;top:52px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:center}
.hd .lg{display:flex;gap:8px;align-items:center;font:700 28px Outfit;letter-spacing:-.03em;color:#0B3B33}.hd .lg svg{width:22px;height:22px;color:#0E7C66}
.hd .g{width:38px;height:38px;border-radius:13px;background:#fff;color:#0B3B33;display:grid;place-items:center}.hd .g svg{width:20px;height:20px}
.car{position:absolute;top:104px;left:16px;display:flex;gap:10px}
.hc{width:318px;height:196px;border-radius:28px;padding:20px;position:relative;overflow:hidden;color:#fff;background:radial-gradient(90% 90% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(165deg,#0B3B33,#062520)}
.hc.b{background:linear-gradient(160deg,#27407A,#1A2C57)}
.hc span{font:600 11.5px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#9FF0D6}.hc.b span{color:#B9C6F2}
.hc b{display:block;font:700 52px/1 Outfit;letter-spacing:-.04em;margin-top:8px}.hc b small{font:500 20px Outfit;color:rgba(255,255,255,.6);letter-spacing:0}
.hc p{margin:6px 0 0;font-size:13px;color:rgba(255,255,255,.72)}.hc .sp{position:absolute;left:0;right:0;bottom:0}
.dots{position:absolute;top:310px;left:0;right:0;display:flex;justify-content:center;gap:5px}.dots i{width:6px;height:6px;border-radius:9px;background:#CDD8D3}.dots i.on{width:18px;background:#0E7C66}
.qs{position:absolute;top:330px;left:16px;right:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.qs div{background:#fff;border-radius:18px;padding:10px 4px 9px;text-align:center;box-shadow:0 10px 22px -18px rgba(11,59,51,.5)}.qs .e{font-size:22px}.qs b{display:block;font:700 15px Outfit;margin-top:5px}.qs small{font-size:11px;color:#7A8A84}
.list{position:absolute;top:424px;left:16px;right:16px;display:flex;flex-direction:column;gap:9px}
.r{display:flex;align-items:center;gap:13px;background:#fff;border-radius:20px;padding:11px 14px 11px 11px;box-shadow:0 10px 22px -18px rgba(11,59,51,.5)}
.r .ic{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;font-size:24px;flex:none}
.r .tx{flex:1;min-width:0}.r b{display:block;font:700 16px Outfit;letter-spacing:-.01em}.r small{font-size:12.5px;color:#5F726C}
.r .v{font:700 14px Figtree;color:var(--c);text-align:right}.r .v small{display:block;font-weight:500;color:#9AAAA4;font-size:11px}
.r svg.o{width:18px;height:18px;color:#B4C2BD;flex:none}`) + `
<div class="hd"><span class="lg">${I.yaprak}Hafif</span><span class="g">${I.ayar}</span></div>
<div class="car">
  <div class="hc"><span>Başlangıçtan bu yana</span><b class="num">−7,6 <small>kg</small></b><p>88,6 kg · hedefe 6,6 kg · bu hızla Ocak sonu</p><div class="sp">${spark(318, 60, '#9FF0D6', 'rgba(159,240,214,.10)')}</div></div>
  <div class="hc b"><span>Sıradaki iğne</span><b class="num">3 gün</b><p>Pazar 09:00 · karın sağ</p></div>
</div>
<div class="dots"><i class="on"></i><i></i><i></i></div>
<div class="qs"><div><i class="e">🥚</i><b class="num">74</b><small>/110 g</small></div><div><i class="e">💧</i><b class="num">1,5</b><small>/2,5 L</small></div><div><i class="e">👟</i><b class="num">6.240</b><small>adım</small></div><div><i class="e">💊</i><b class="num">1/3</b><small>takviye</small></div></div>
<div class="list">
  <div class="r" style="--c:#B06D10"><span class="ic e" style="background:#FBF0DC">🍲</span><span class="tx"><b>Ne yesem?</b><small>Akşam: tavuk şiş ve bulgur</small></span><span class="v num">+38 g<small>protein</small></span>${I.ok.replace('<svg', '<svg class="o"')}</div>
  <div class="r" style="--c:#0E7C66"><span class="ic e" style="background:#E1F3EC">⚖️</span><span class="tx"><b>Kilo ve ölçüler</b><small>Grafik, bel, fotoğraflar</small></span><span class="v num">−0,9<small>bu hafta</small></span>${I.ok.replace('<svg', '<svg class="o"')}</div>
  <div class="r" style="--c:#27407A"><span class="ic e" style="background:#E9EEF9">💉</span><span class="tx"><b>İğneler ve doz planı</b><small>Bölge önerisi, yan etkiler</small></span><span class="v">Pazar<small>sıradaki</small></span>${I.ok.replace('<svg', '<svg class="o"')}</div>
  <div class="r" style="--c:#9A7A22"><span class="ic e" style="background:#F8F0DA">🏅</span><span class="tx"><b>Başarılar</b><small>Sıradaki: 30 gün su</small></span><span class="v num">12<small>rozet</small></span>${I.ok.replace('<svg', '<svg class="o"')}</div>
</div>` + nav;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [ad, h] of [['a-pano', A], ['b-kartpostal', B], ['c-serit', C]]) {
    const f = path.join(OUT, '_' + ad + '.html'); fs.writeFileSync(f, h);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f);
  }
  await b.close(); console.log('tamam');
})();
