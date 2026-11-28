// Özet: sade 3 seçenek. Kilo alanı büyük; altta eşit kutular yerine farklı düzenler.
// 1 · Sakin (çizgiler ve iki satır)  2 · Deste (üst üste kartlar)  3 · Gösterge (yay ve baloncuklar)
// Çalıştırma: node magaza/taslak/ozet-sade/uret.js <playwright modül yolu>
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
  sag: ic('<path d="M9 6l6 6-6 6"/>', 2),
};
const KG = [96.2, 95.6, 95.1, 94.8, 94.1, 93.7, 93.2, 92.9, 92.3, 91.9, 91.6, 91.0, 90.7, 90.2, 89.8, 89.5, 89.1, 88.6];
const curve = (w, h, c, a) => { const mn = 88.2, mx = 96.4;
  const z = KG.map((v, i) => [i / (KG.length - 1) * (w - 8), 6 + (mx - v) / (mx - mn) * (h - 14)]);
  const d = z.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), e = z.at(-1), id = 'g' + Math.random().toString(36).slice(2, 7);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${e[0]} ${h}L0 ${h}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="8" fill="${c}" opacity=".22"/><circle cx="${e[0]}" cy="${e[1]}" r="4" fill="${c}"/></svg>`; };
const head = (css, bg = '#F1F5F3') => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/www/fonts/fonts.css"><style>
*{box-sizing:border-box}html,body{margin:0}
.ph{width:390px;height:844px;position:relative;overflow:hidden;font:15px/1.4 Figtree,sans-serif;color:#0B2420;background:${bg}}
.e{font-family:"Noto Color Emoji";font-style:normal;line-height:1}.n{font-variant-numeric:tabular-nums}svg{display:block}
.stat{position:absolute;top:0;left:0;right:0;height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font:600 15px Figtree;z-index:3}
.hd{position:absolute;top:52px;left:22px;right:22px;display:flex;justify-content:space-between;align-items:center;z-index:3}
.hd .lg{display:flex;align-items:center;gap:8px;font:700 24px Outfit;letter-spacing:-.03em}.hd .lg svg{width:21px;height:21px;color:#0E7C66}
.hd small{font:500 13px Figtree;color:#62756F}
.hd .g{width:36px;height:36px;border-radius:12px;background:#fff;display:grid;place-items:center;box-shadow:0 4px 12px -6px rgba(0,0,0,.2)}.hd .g svg{width:18px;height:18px}
.nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:rgba(255,255,255,.95);border-top:1px solid #E0E8E4;display:grid;grid-template-columns:repeat(5,1fr);padding-top:9px;z-index:3}
.nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 11px Figtree;color:#8FA39C}.nav div svg{width:24px;height:24px}.nav .on{color:#0E7C66}
.nav .pl{width:52px;height:52px;margin:-14px auto 0;border-radius:18px;background:#0B3B33;color:#fff;display:grid;place-items:center;font:300 32px Figtree;box-shadow:0 10px 20px -8px rgba(11,59,51,.6)}
${css}</style></head><body><div class="ph"><div class="stat"><span>20:41</span><span>●●● ▮</span></div>`;
const nav = `<div class="nav"><div class="on">${I.ev}Özet</div><div>${I.gun}Günlük</div><div><span class="pl">+</span></div><div>${I.tarti}Kilo</div><div>${I.igne}İğneler</div></div></div></body></html>`;
const hd = (koyu) => `<div class="hd"${koyu ? ' style="color:#fff"' : ''}><span class="lg">${I.yaprak}Hafif</span><span style="display:flex;align-items:center;gap:12px"><small${koyu ? ' style="color:rgba(255,255,255,.65)"' : ''}>28 Kasım</small><span class="g"${koyu ? ' style="background:rgba(255,255,255,.12);color:#fff;box-shadow:none"' : ''}>${I.ayar}</span></span></div>`;

/* ---------- 1 · Sakin: büyük kilo kartı; altta üç ince çizgi ve iki sade satır ---------- */
const S1 = head(`
.hero{position:absolute;top:100px;left:16px;right:16px;height:318px;border-radius:30px;overflow:hidden;color:#fff;
 background:radial-gradient(90% 80% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(170deg,#0B3B33,#062520);box-shadow:0 24px 44px -26px rgba(6,37,32,.9)}
.hero .k{position:absolute;left:24px;top:24px}.hero .k span{font:600 12px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#9FF0D6}
.hero .k b{display:block;font:700 84px/.95 Outfit;letter-spacing:-.05em;margin-top:10px}.hero .k b small{font:500 26px Outfit;letter-spacing:0;color:rgba(255,255,255,.55);margin-left:4px}
.hero .k em{display:block;margin-top:10px;font-style:normal;font-size:15px;color:rgba(255,255,255,.75)}.hero .k em b{display:inline;font:600 15px Figtree;letter-spacing:0;color:#fff}
.hero .cv{position:absolute;left:0;right:0;bottom:56px}
.hero .ft{position:absolute;left:24px;right:24px;bottom:20px;display:flex;justify-content:space-between;font:600 13px Figtree;color:rgba(255,255,255,.65)}.hero .ft b{color:#fff}
.bg{position:absolute;top:442px;left:28px;right:28px}
.bg h3{margin:0 0 14px;font:700 13px Figtree;letter-spacing:.08em;text-transform:uppercase;color:#62756F}
.ln{display:grid;grid-template-columns:70px 1fr 78px;align-items:center;gap:12px;margin-bottom:15px;font-size:14.5px}
.ln span{font-weight:600}.ln i{height:8px;border-radius:9px;background:#E1E9E5;position:relative;overflow:hidden}.ln i u{position:absolute;inset:0 auto 0 0;border-radius:9px;background:var(--c)}
.ln b{text-align:right;font:600 14.5px Figtree}.ln b small{color:#8FA39C;font-weight:500}
.rows{position:absolute;top:592px;left:16px;right:16px;background:#fff;border-radius:22px;box-shadow:0 14px 30px -22px rgba(11,59,51,.5)}
.r{display:flex;align-items:center;gap:13px;padding:13px 16px}.r+.r{border-top:1px solid #EDF2EF}
.r .d{width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 0 5px var(--s)}
.r .tx{flex:1}.r .tx b{display:block;font:700 15.5px Outfit}.r .tx small{font-size:12.5px;color:#62756F}.r svg{width:18px;height:18px;color:#B4C2BD}`) + hd() + `
<div class="hero"><div class="k"><span>54 günde verdiğin</span><b class="n">−7,6<small>kg</small></b><em>Şimdi <b class="n">88,6 kg</b> · hedefe 6,6 kg</em></div>
 <div class="cv">${curve(358, 96, '#9FF0D6', .22)}</div><div class="ft"><span class="n">96,2 kg</span><span>bu hızla <b>Ocak sonu</b></span><span class="n">hedef 82</span></div></div>
<div class="bg"><h3>Bugün</h3>
 <div class="ln" style="--c:#C27A12"><span>Protein</span><i><u style="width:67%"></u></i><b class="n">74 <small>/ 110 g</small></b></div>
 <div class="ln" style="--c:#2E8BC0"><span>Su</span><i><u style="width:60%"></u></i><b class="n">1,5 <small>/ 2,5 L</small></b></div>
 <div class="ln" style="--c:#1C8EA6"><span>Adım</span><i><u style="width:83%"></u></i><b class="n">6.240</b></div></div>
<div class="rows">
 <div class="r" style="--c:#3651A0;--s:#E8EDF9"><span class="d"></span><span class="tx"><b>İğne 3 gün sonra</b><small>Pazar 09:00 · karın sağ</small></span>${I.sag}</div>
 <div class="r" style="--c:#C27A12;--s:#FBF0DC"><span class="d"></span><span class="tx"><b>Akşam için: tavuk şiş</b><small>Ne yesem? · +38 g protein</small></span>${I.sag}</div></div>` + nav;

/* ---------- 2 · Deste: büyük kilo; altta üst üste duran kartlar, öndeki "Bugün" ---------- */
const S2 = head(`
.stat{color:#fff}
.top{position:absolute;inset:0 0 auto 0;height:470px;background:radial-gradient(90% 60% at 100% 0%,#1F8A70 0%,transparent 60%),linear-gradient(175deg,#0B3B33,#062520)}
.k{position:absolute;left:24px;right:24px;top:112px;color:#fff;text-align:center}.k span{font:600 12px Figtree;letter-spacing:.12em;text-transform:uppercase;color:#9FF0D6}
.k b{display:block;font:700 92px/.95 Outfit;letter-spacing:-.05em;margin-top:10px}.k b small{font:500 28px Outfit;color:rgba(255,255,255,.55);letter-spacing:0;margin-left:4px}
.k em{display:block;margin-top:8px;font-style:normal;font-size:15px;color:rgba(255,255,255,.75)}
.cv{position:absolute;left:0;right:0;top:300px}
.prog{position:absolute;left:28px;right:28px;top:398px;color:rgba(255,255,255,.65);font:600 12.5px Figtree}
.prog .ra{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.14);margin-bottom:8px}.prog .ra i{position:absolute;inset:0 46% 0 0;border-radius:9px;background:#9FF0D6}
.prog .ra u{position:absolute;left:54%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff}.prog div.lb{display:flex;justify-content:space-between}.prog b{color:#fff}
.tab{position:absolute;left:var(--l);right:var(--l);height:120px;border-radius:24px 24px 0 0;padding:11px 20px;display:flex;justify-content:space-between;font:700 13.5px Figtree;color:var(--c);background:var(--b);box-shadow:0 -8px 20px -14px rgba(0,0,0,.4)}
.tab small{font-weight:600;opacity:.8}
.front{position:absolute;left:16px;right:16px;top:560px;height:220px;border-radius:26px;background:#fff;box-shadow:0 -10px 30px -18px rgba(0,0,0,.45);padding:18px 20px}
.front h3{margin:0;display:flex;justify-content:space-between;font:700 18px Outfit;color:#0B3B33}.front h3 small{font:500 12.5px Figtree;color:#8FA39C}
.trio{display:grid;grid-template-columns:repeat(3,1fr);margin-top:14px}.trio div{padding:0 4px}.trio div+div{border-left:1px solid #EDF2EF;padding-left:14px}
.trio span{font:600 12px Figtree;color:var(--c)}.trio b{display:block;font:700 26px Outfit;letter-spacing:-.03em;margin-top:2px}.trio b small{font:500 12px Figtree;color:#8FA39C;letter-spacing:0}
.trio i{display:block;height:5px;border-radius:9px;background:#E8EEEB;margin-top:8px;overflow:hidden}.trio i u{display:block;height:100%;background:var(--c);border-radius:9px}`, '#062520') + hd(1) + `
<div class="top"></div>
<div class="k"><span>54 günde verdiğin</span><b class="n">−7,6<small>kg</small></b><em>Şimdi 88,6 kg</em></div>
<div class="cv">${curve(390, 86, '#9FF0D6', .18)}</div>
<div class="prog"><div class="ra"><i></i><u></u></div><div class="lb"><span class="n">96,2</span><span>hedefe <b>6,6 kg</b> · bu hızla <b>Ocak sonu</b></span><span class="n">82</span></div></div>
<div class="tab" style="--l:46px;top:476px;--b:#F7EED6;--c:#8A6A14"><span>Başarılar</span><small>12 rozet</small></div>
<div class="tab" style="--l:34px;top:504px;--b:#FBF0DC;--c:#9A5D0B"><span>Ne yesem?</span><small>tavuk şiş</small></div>
<div class="tab" style="--l:24px;top:532px;--b:#E8EDF9;--c:#27407A"><span>İğne</span><small>3 gün sonra</small></div>
<div class="front"><h3>Bugün<small>kartları yukarı kaydır</small></h3>
 <div class="trio"><div style="--c:#C27A12"><span>Protein</span><b class="n">74<small>/110 g</small></b><i><u style="width:67%"></u></i></div>
 <div style="--c:#2E8BC0"><span>Su</span><b class="n">1,5<small>/2,5 L</small></b><i><u style="width:60%"></u></i></div>
 <div style="--c:#1C8EA6"><span>Adım</span><b class="n">6.240</b><i><u style="width:83%"></u></i></div></div><p style="margin:18px 0 0;padding:12px 14px;border-radius:14px;background:#FBF0DC;font-size:13.5px;color:#7A4A08"><b style="font-weight:700">Akşam bir öğün daha yeter.</b> Tavuk şiş ile protein hedefin tamamlanır.</p></div>` + nav;

/* ---------- 3 · Gösterge: açık zemin, büyük yay; altta önceliğe göre büyüyen baloncuklar ---------- */
const arc = p => { const R = 150, cx = 179, cy = 172, L = Math.PI * R; return `<svg width="358" height="186" viewBox="0 0 358 186"><defs><linearGradient id="ag" x1="0" x2="1"><stop offset="0" stop-color="#5EE0B5"/><stop offset="1" stop-color="#0E7C66"/></linearGradient></defs>
 <path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="#DCE7E2" stroke-width="16" stroke-linecap="round"/>
 <path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="url(#ag)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${L * p} ${L}"/>
 <circle cx="${cx - R * Math.cos(Math.PI * p)}" cy="${cy - R * Math.sin(Math.PI * p)}" r="12" fill="#fff" stroke="#0E7C66" stroke-width="5"/></svg>`; };
const S3 = head(`
.ph{background:radial-gradient(120% 420px at 50% 0%,#DDEFE7 0%,#F1F5F3 70%)}
.g3{position:absolute;top:108px;left:16px}
.k{position:absolute;left:0;right:0;top:186px;text-align:center}.k span{font:600 12px Figtree;letter-spacing:.1em;text-transform:uppercase;color:#0E7C66}
.k b{display:block;font:700 76px/.95 Outfit;letter-spacing:-.05em;color:#0B3B33;margin-top:6px}.k b small{font:500 24px Outfit;color:#8FA39C;letter-spacing:0;margin-left:3px}
.k em{display:block;margin-top:6px;font-style:normal;font-size:14.5px;color:#62756F}.k em b{display:inline;font:600 14.5px Figtree;color:#0B2420;letter-spacing:0}
.ends{position:absolute;top:296px;left:30px;right:30px;display:flex;justify-content:space-between;font:600 12.5px Figtree;color:#8FA39C}
.eta{position:absolute;top:332px;left:50%;transform:translateX(-50%);background:#fff;border-radius:99px;padding:7px 14px;font:600 13px Figtree;color:#0B3B33;box-shadow:0 8px 20px -14px rgba(11,59,51,.6);white-space:nowrap}
.bub{position:absolute;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:var(--s);color:var(--c)}
.bub::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--c) var(--p),transparent 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px))}
.bub span{font:700 11px Figtree;letter-spacing:.08em;text-transform:uppercase}.bub b{font:700 var(--fs) Outfit;letter-spacing:-.03em;color:#0B2420;line-height:1.05}.bub small{font-size:11.5px;color:#62756F}
.hint{position:absolute;top:398px;left:24px;font:700 12.5px Figtree;letter-spacing:.08em;text-transform:uppercase;color:#62756F}
.shot{position:absolute;left:16px;right:16px;top:676px;height:62px;border-radius:20px;background:#0B3B33;color:#fff;display:flex;align-items:center;gap:12px;padding:0 16px}
.shot .d{width:36px;height:36px;border-radius:12px;background:rgba(159,240,214,.14);color:#9FF0D6;display:grid;place-items:center}.shot .d svg{width:20px;height:20px}
.shot .tx{flex:1}.shot b{display:block;font:700 15.5px Outfit}.shot small{font-size:12.5px;color:rgba(255,255,255,.65)}.shot>svg{width:18px;height:18px;color:rgba(255,255,255,.5)}`) + hd() + `
<div class="g3">${arc(.54)}</div>
<div class="k"><span>54 günde</span><b class="n">−7,6<small>kg</small></b><em>Şimdi <b class="n">88,6 kg</b></em></div>
<div class="ends"><span class="n">96,2</span><span class="n">hedef 82</span></div>
<div class="eta">Hedefe 6,6 kg · bu hızla <b>Ocak sonu</b></div>
<div class="hint">Bugün en çok</div>
<div class="bub" style="left:22px;top:428px;width:172px;height:172px;--s:#FBF0DC;--c:#C27A12;--p:67%;--fs:38px"><span>Protein</span><b class="n">36 g</b><small>kaldı · 74/110</small></div>
<div class="bub" style="left:206px;top:440px;width:128px;height:128px;--s:#E2F0F9;--c:#2E8BC0;--p:60%;--fs:28px"><span>Su</span><b class="n">1 L</b><small>kaldı</small></div>
<div class="bub" style="left:282px;top:570px;width:92px;height:92px;--s:#DDF1F4;--c:#1C8EA6;--p:83%;--fs:19px"><span style="font-size:10px">Adım</span><b class="n">6.240</b></div>
<div class="bub" style="left:176px;top:590px;width:84px;height:84px;--s:#FCEFD9;--c:#B06D10;--p:0%;--fs:28px"><i class="e" style="font-size:30px">🍗</i><small style="font-size:10.5px;color:#9A5D0B;font-weight:700">Ne yesem?</small></div>
<div class="shot"><span class="d">${I.igne}</span><span class="tx"><b>İğne 3 gün sonra</b><small>Pazar 09:00 · karın sağ</small></span>${I.sag}</div>` + nav;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const [ad, h] of [['1-sakin', S1], ['2-deste', S2], ['3-gosterge', S3]]) {
    const f = path.join(OUT, '_' + ad + '.html'); fs.writeFileSync(f, h);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f);
  }
  await b.close(); console.log('tamam');
})();
