// İngilizce tarama: uygulamayı İngilizce açar, sekmeleri ve görünen düğmeleri tek tek dener, sözlükte olmayan metinleri listeler.
// Çalıştırma: node tests/ingilizce-tarama.js <çıktı.json> [en-US|en-GB]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), KOPYA = path.join(os.tmpdir(), 'hafif-en.html');
const LOC = process.argv[3] || 'en-US';
{ const h = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8'), son = h.lastIndexOf('})();');
  fs.writeFileSync(KOPYA, h.slice(0, son) + 'window.__hf={render,openPaywall,setTab(t){tab=t},get tab(){return tab},closeSheet,I18,tx,openSheet,openOnboard,showCelebration,exportPdf,get S(){return S}};\n' + h.slice(son)); }
const kaynak = fs.readFileSync(path.join(__dirname, 'asama2.js'), 'utf8');
const al = ad => { const i = kaynak.indexOf('function ' + ad + '('); let d = 0, j = kaynak.indexOf(') {', i) + 2; for (; j < kaynak.length; j++) { if (kaynak[j] === '{') d++; else if (kaynak[j] === '}' && --d === 0) break; } return kaynak.slice(i, j + 1); };
const T = '2026-12-10', gun = (z, n) => { const x = new Date(z); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const sahte = eval('(' + al('sahte') + ')'), uzun = eval('(' + al('uzun') + ')');
const MISS = new Map(), HATA = [];
const topla = async p => { const m = await p.evaluate(() => [...__hf.I18.miss.entries()]); for (const [k, v] of m) MISS.set(k, (MISS.get(k) || 0) + v); };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: LOC, viewport: { width: 390, height: 844 } });
  const ac = async (S, o = {}) => { const p = await ctx.newPage(); p.on('pageerror', e => HATA.push(e.message)); await p.clock.setFixedTime(new Date(T + 'T20:41:00'));
    await p.addInitScript(S => { localStorage.clear(); if (S) localStorage.setItem('doz-defteri', JSON.stringify(S)); }, S || null);
    await p.addInitScript(sahte, Object.assign({ health: true }, o)); await p.goto('file://' + KOPYA); await p.waitForSelector('#view', { state: 'attached' });
    await p.evaluate(() => document.dispatchEvent(new Event('deviceready'))); await p.waitForTimeout(1500); return p; };
  const hesaplar = [['igneli', uzun()], ['ignesiz', (() => { const S = uzun({ shots: [] }); S.profile.usesShots = false; return S; })()],
    // yeni kullanıcı: tek tartı, tek iğne, boy ve yağ yok; boş durum metinleri (grafik uyarıları, BMI çağrısı) ancak böyle görünür
    ['yeni', (() => { const S = uzun(); S.weights = S.weights.slice(-1).map(w => { const x = Object.assign({}, w); delete x.fat; delete x.fatPct; return x; }); S.shots = S.shots.slice(-1); S.profile.heightCm = null; delete S.profile.bmiGizle; S.daily = {}; S.steps = {}; S.measures = []; S.photos = []; return S; })()]];
  for (const ios of [false, true]) for (const [ad, S] of hesaplar) {
    if (ios && ad !== 'igneli') continue;
    for (const t of ['ozet', 'besin', 'kilo', 'igne', 'adim', 'ayar']) {
      const p = await ac(S, { ios }); await p.evaluate(t => { __hf.setTab(t); __hf.render(); }, t); await p.waitForTimeout(400);
      // açılır bölümler
      await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true)); await p.waitForTimeout(200);
      const n = await p.evaluate(() => document.querySelectorAll('#view button, #view [role=button], #view a, nav button').length);
      for (let i = 0; i < Math.min(n, 90); i++) {
        await p.evaluate(([i, t]) => { try { __hf.closeSheet(); } catch (_) {} document.querySelectorAll('.toast,#paywall,#celeb,.celeb,#defter').forEach(x => x.remove()); if (__hf.tab !== t) { __hf.setTab(t); __hf.render(); } const L = [...document.querySelectorAll('#view button, #view [role=button], #view a, nav button')]; const e = L[i]; if (e && !/sil|del|remove|reset|sifirla/i.test(Object.keys(e.dataset).join(' ')) && e.offsetParent) e.click(); }, [i, t]).catch(() => {});
        await p.waitForTimeout(250);
        // açılan penceredeki düğmeler (bir kademe)
        const m = await p.evaluate(() => document.querySelectorAll('#sheetRoot button').length).catch(() => 0);
        for (let j = 0; j < Math.min(m, 25); j++) { await p.evaluate(j => { const e = [...document.querySelectorAll('#sheetRoot button')][j]; if (e && e.offsetParent && !/kaydet|save|sil|del/i.test((e.textContent || '') + Object.keys(e.dataset).join(' '))) e.click(); }, j).catch(() => {}); await p.waitForTimeout(120); }
      }
      await topla(p); await p.close();
    }
    // ödeme ekranı, kurulum, kutlama, PDF, bildirimler
    const p = await ac(S, { ios });
    await p.evaluate(() => __hf.openPaywall('ayarlar')); await p.waitForTimeout(600);
    await p.evaluate(() => document.querySelectorAll('#paywall button').forEach(b => { if (!/buy|satin|al$/i.test(b.id)) try { b.click(); } catch (_) {} })).catch(() => {});
    await p.waitForTimeout(300);
    await p.evaluate(() => { const P = window.__pend; if (P) for (const n of P.values()) { __hf.tx(n.title); __hf.tx(n.body); } });
    await p.evaluate(() => __hf.exportPdf && __hf.exportPdf()).catch(() => {}); await p.waitForTimeout(2500);
    await topla(p); await p.close();
  }
  // kurulum: iğneli ve iğnesiz yol
  for (const uses of ['1', '0']) {
    const p = await ac(null); await p.waitForTimeout(500);
    for (let k = 0; k < 14; k++) {
      await p.evaluate(u => { const o = document.querySelector('#onb'); if (!o) return; const tos = o.querySelector('#obTos'); if (tos && !tos.checked) tos.click();
        const us = o.querySelector(`[data-ob-uses="${u}"]`); if (us && !us.classList.contains('sel')) us.click();
        o.querySelectorAll('input[type=number],input[inputmode=decimal]').forEach(i => { if (!i.value) { i.value = i.id === 'obGoal' ? '80' : '95'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
        o.querySelectorAll('.obopt:not(.sel)').forEach((x, i) => { if (i === 0 && !x.dataset.obUses) x.click(); });
        const n = o.querySelector('[data-ob="next"]:not([disabled]),[data-ob="finish"],[data-ob="remlater"],[data-ob="remon"]'); if (n) n.click(); }, uses).catch(() => {});
      await p.waitForTimeout(400); await topla(p);
    }
    await topla(p); await p.close();
  }
  await b.close();
  const L = [...MISS.entries()].sort((a, b) => b[1] - a[1]);
  fs.writeFileSync(process.argv[2], JSON.stringify(Object.fromEntries(L), null, 1));
  console.log('eksik metin:', L.length, 'sayfa hatası:', HATA.length, HATA.slice(0, 5));
})();
